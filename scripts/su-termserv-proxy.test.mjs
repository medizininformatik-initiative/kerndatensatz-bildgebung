// Tests for .github/actions/su-termserv-proxy/su-termserv-proxy.sh (issue
// #50), the script behind the SU-TermServ proxy action. docker, openssl, curl
// and sleep are replaced by stand-ins on PATH, so the tests stay offline,
// start no container and need no certificate.
//
// Runs via `node --test scripts/*.test.mjs` (convention-check.yml). Needs bash
// and jq, which the ubuntu runners have. A created module does not keep the
// action (first-run-bootstrap.sh removes it), so the tests skip there.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const repository = fileURLToPath(new URL("../", import.meta.url));
const ACTION_DIR = join(repository, ".github/actions/su-termserv-proxy");
const SCRIPT = join(ACTION_DIR, "su-termserv-proxy.sh");
const present = existsSync(SCRIPT);
const skip = present ? false : "the SU-TermServ proxy action is not in this repository (created module)";

const PROXY = "http://127.0.0.1:8090/fhir";
const TRUSTED = ["#ig-template", "https://github.com/medizininformatik-initiative/ig-template-mii-kds"];
const CERTIFICATE = {
  SU_TERMSERV_CLIENT_CERT: Buffer.from("certificate").toString("base64"),
  SU_TERMSERV_CLIENT_KEY: Buffer.from("encrypted key").toString("base64"),
  SU_TERMSERV_CLIENT_PASSWORD: "secret",
};

// Stand-ins: docker and curl record their arguments; openssl writes the file
// named after -out; curl succeeds unless CURL_FAILS is set; sleep returns at once.
function stubs(dir) {
  const bin = join(dir, "bin");
  mkdirSync(bin);
  const write = (name, body) => {
    writeFileSync(join(bin, name), `#!/usr/bin/env bash\n${body}\n`);
    chmodSync(join(bin, name), 0o755);
  };
  write("docker", `echo "$*" >> "${dir}/docker.log"\nif [ "$1" = logs ]; then echo "nginx log line"; fi`);
  write(
    "openssl",
    `while [ $# -gt 0 ]; do if [ "$1" = "-out" ]; then echo "decrypted key" > "$2"; fi; shift; done`,
  );
  write("curl", `echo "$*" >> "${dir}/curl.log"\nif [ -n "\${CURL_FAILS:-}" ]; then exit 22; fi`);
  write("sleep", "exit 0");
  return bin;
}

// One run of the script in a fresh directory. `settings` is the content of the
// module's settings file (undefined: no file).
function run({ env = {}, settings } = {}) {
  const dir = mkdtempSync(join(tmpdir(), "su-termserv-proxy-"));
  const bin = stubs(dir);
  const moduleSettings = join(dir, "module-fhir-settings.json");
  if (settings !== undefined) writeFileSync(moduleSettings, settings);
  const outputFile = join(dir, "output");
  const summaryFile = join(dir, "summary");
  writeFileSync(outputFile, "");
  writeFileSync(summaryFile, "");
  const result = spawnSync("bash", [SCRIPT], {
    encoding: "utf8",
    env: {
      PATH: `${bin}:${process.env.PATH}`,
      RUNNER_TEMP: dir,
      GITHUB_OUTPUT: outputFile,
      GITHUB_STEP_SUMMARY: summaryFile,
      ACTION_DIR,
      MODULE_SETTINGS: moduleSettings,
      ...env,
    },
  });
  const outputs = Object.fromEntries(
    readFileSync(outputFile, "utf8")
      .split("\n")
      .filter(Boolean)
      .map((line) => [line.slice(0, line.indexOf("=")), line.slice(line.indexOf("=") + 1)]),
  );
  const log = (name) => (existsSync(join(dir, name)) ? readFileSync(join(dir, name), "utf8") : "");
  return {
    status: result.status,
    stdout: result.stdout,
    stderr: result.stderr,
    outputs,
    dir,
    docker: log("docker.log"),
    curl: log("curl.log"),
    summary: readFileSync(summaryFile, "utf8"),
    effective: () => JSON.parse(readFileSync(outputs["fhir-settings"], "utf8")),
  };
}

test("without a certificate the action falls back to tx.fhir.org and starts nothing", { skip }, () => {
  const r = run();
  assert.equal(r.status, 0, r.stderr);
  assert.equal(r.outputs.tx, "https://tx.fhir.org");
  assert.equal(r.outputs.mode, "fallback");
  assert.equal(r.outputs.host, "");
  assert.equal(r.outputs["container-name"], "");
  assert.equal(r.docker, "", "no container may be started in fallback mode");
  assert.match(r.stdout, /::notice::No SU-TermServ client certificate configured/);
  assert.match(r.summary, /public HL7 fallback/);
});

test("a partial secret set counts as no certificate", { skip }, () => {
  const r = run({ env: { SU_TERMSERV_CLIENT_CERT: CERTIFICATE.SU_TERMSERV_CLIENT_CERT } });
  assert.equal(r.status, 0, r.stderr);
  assert.equal(r.outputs.mode, "fallback");
  assert.equal(r.docker, "");
});

test("with fallback off, a missing certificate fails the step", { skip }, () => {
  const r = run({ env: { FALLBACK: "false" } });
  assert.equal(r.status, 1);
  assert.match(r.stdout, /::error::SU-TermServ client certificate not configured/);
  assert.equal(r.outputs.tx, undefined);
});

test("with a certificate the proxy starts for the default host", { skip }, () => {
  const r = run({ env: CERTIFICATE });
  assert.equal(r.status, 0, r.stderr);
  assert.equal(r.outputs.tx, PROXY);
  assert.equal(r.outputs.mode, "su-termserv");
  assert.equal(r.outputs.host, "ontoserver.mii-termserv.de");
  assert.equal(r.outputs["container-name"], "su-termserv-proxy");
  const conf = readFileSync(join(r.dir, "su-termserv-proxy/nginx.conf"), "utf8");
  assert.match(conf, /proxy_pass https:\/\/ontoserver\.mii-termserv\.de;/);
  assert.doesNotMatch(conf, /__SU_TERMSERV_HOST__/);
  assert.match(r.docker, /^run --detach --name su-termserv-proxy .*--publish 8090:80 nginx:[\d.]+-alpine@sha256:[0-9a-f]{64}$/m);
  assert.match(r.curl, /http:\/\/127\.0\.0\.1:8090\/fhir\/metadata/);
  assert.ok(existsSync(join(r.dir, "su-termserv-proxy/certs/client-key.key")));
  assert.ok(
    !existsSync(join(r.dir, "su-termserv-proxy/certs/client-key-encrypted.key")),
    "the encrypted key copy must be deleted",
  );
  assert.match(r.summary, /SU-TermServ \(ontoserver\.mii-termserv\.de\) via client-certificate proxy/);
});

test("the host and the container name are switchable", { skip }, () => {
  const r = run({
    env: { ...CERTIFICATE, SU_TERMSERV_HOST: "ontoserver-staging.su-termserv.de", CONTAINER: "preview-nginx" },
  });
  assert.equal(r.status, 0, r.stderr);
  assert.equal(r.outputs.host, "ontoserver-staging.su-termserv.de");
  assert.equal(r.outputs["container-name"], "preview-nginx");
  const conf = readFileSync(join(r.dir, "su-termserv-proxy/nginx.conf"), "utf8");
  assert.match(conf, /proxy_pass https:\/\/ontoserver-staging\.su-termserv\.de;/);
  assert.match(r.docker, /--name preview-nginx /);
});

test("anything but a plain host name is refused before a container starts", { skip }, () => {
  for (const host of ["example.org/fhir", "example.org; return 200", "https://example.org", "a b"]) {
    const r = run({ env: { ...CERTIFICATE, SU_TERMSERV_HOST: host } });
    assert.equal(r.status, 1, host);
    assert.match(r.stdout, /is not a host name/);
    assert.equal(r.docker, "", host);
  }
});

test("an unreachable SU-TermServ fails the step with the nginx log and no fallback", { skip }, () => {
  const r = run({ env: { ...CERTIFICATE, CURL_FAILS: "1" } });
  assert.equal(r.status, 1);
  assert.match(r.stdout, /::error::SU-TermServ is not reachable through the proxy/);
  assert.match(r.stdout, /nginx log line/);
  assert.equal(r.curl.trim().split("\n").length, 10, "ten readiness attempts");
  assert.equal(r.outputs.tx, undefined, "no terminology server may be selected");
});

// The effective FHIR settings (ADR 0008): the five cases of its evidence.
test("settings: a missing module file yields the proxy entry and the template trust", { skip }, () => {
  const s = run().effective();
  assert.deepEqual(s.servers.map((x) => x.url), [PROXY]);
  assert.equal(s.servers[0].allowHttp, true);
  assert.equal(s.servers[0].allowPrivateNetwork, true);
  assert.deepEqual(s.trustedTemplates, TRUSTED);
});

test("settings: an old module file (proxy entry only) gains the template trust", { skip }, () => {
  const old = { servers: [{ url: PROXY, type: "fhir", authenticationType: "none", allowHttp: true }] };
  const s = run({ settings: JSON.stringify(old) }).effective();
  assert.deepEqual(s.servers, old.servers, "the module's proxy entry is kept as it is, not duplicated");
  assert.deepEqual(s.trustedTemplates, TRUSTED);
});

test("settings: a complete module file stays as it is", { skip }, () => {
  const complete = JSON.parse(readFileSync(join(repository, ".github/fhir-settings.json"), "utf8"));
  const s = run({ settings: JSON.stringify(complete) }).effective();
  assert.deepEqual(s.servers, complete.servers);
  assert.deepEqual(s.trustedTemplates, [...complete.trustedTemplates].sort());
});

test("settings: the module's own entries are kept and \"all\" is never added", { skip }, () => {
  const own = {
    servers: [{ url: "https://tx.example.org/fhir", type: "fhir" }],
    trustedTemplates: ["my.own.template"],
    apiKeys: { example: "x" },
  };
  const s = run({ settings: JSON.stringify(own) }).effective();
  assert.deepEqual(s.servers.map((x) => x.url), ["https://tx.example.org/fhir", PROXY]);
  assert.deepEqual(s.trustedTemplates, [...TRUSTED, "my.own.template"]);
  assert.deepEqual(s.apiKeys, own.apiKeys);
  assert.ok(!s.trustedTemplates.includes("all"));
});

test("settings: invalid JSON in the module file fails the step", { skip }, () => {
  const r = run({ settings: "{ not json" });
  assert.equal(r.status, 1);
  assert.match(r.stdout, /::error::.* is not a JSON object/);
  assert.equal(r.outputs["fhir-settings"], undefined);
});
