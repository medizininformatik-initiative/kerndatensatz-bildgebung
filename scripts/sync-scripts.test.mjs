// sync-scripts.test.mjs — the template tooling sync must detect drift, repair
// it, leave template-only and module-local files alone, and be a no-op inside
// the template repository itself.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, cpSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = join(here, "..");
const sh = (args, cwd, env = {}) =>
  execFileSync("bash", [join(cwd, "scripts/sync-scripts.sh"), ...args], {
    cwd, env: { ...process.env, ...env }, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"],
  });
const git = (args, cwd) => execFileSync("git", args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });

// A throw-away "template" (this repo's scripts/ as a bare-ish git source) and a
// "module" that holds a copy of it. Nothing touches the real repository.
function fixture() {
  const root = mkdtempSync(join(tmpdir(), "sync-scripts-"));
  const src = join(root, "template"); mkdirSync(src);
  // Without the module's own sync record: the template never carries one.
  cpSync(join(repoRoot, "scripts"), join(src, "scripts"), {
    recursive: true,
    filter: (p) => !p.endsWith(".template-sync"),
  });
  git(["init", "-q", "-b", "main"], src);
  git(["-c", "user.name=t", "-c", "user.email=t@t", "add", "."], src);
  git(["-c", "user.name=t", "-c", "user.email=t@t", "commit", "-q", "-m", "seed"], src);
  git(["tag", "v0.0.1"], src); // the sync takes the latest release tag by default
  const mod = join(root, "module"); mkdirSync(mod);
  cpSync(join(src, "scripts"), join(mod, "scripts"), { recursive: true });
  git(["init", "-q"], mod); // a module without the template's remote → sync runs
  return { root, src, mod };
}

test("a module whose scripts/ equals the template passes --check", () => {
  const { root, src, mod } = fixture();
  const out = sh(["--check"], mod, { SRC_REPO: src });
  assert.match(out, /in sync/);
  rmSync(root, { recursive: true, force: true });
});

test("drift in a propagated script fails --check and is repaired by a write run", () => {
  const { root, src, mod } = fixture();
  const target = join(mod, "scripts/convention-check.mjs");
  writeFileSync(target, readFileSync(target, "utf8") + "\n// local edit\n");
  assert.throws(() => sh(["--check"], mod, { SRC_REPO: src }), (e) => /DRIFTED.*1 file/.test(String(e.stdout)) && /differs: scripts\/convention-check\.mjs/.test(String(e.stdout)));
  const out = sh([], mod, { SRC_REPO: src });
  assert.match(out, /updated: scripts\/convention-check\.mjs/);
  assert.equal(readFileSync(target, "utf8"), readFileSync(join(src, "scripts/convention-check.mjs"), "utf8"));
  assert.ok(existsSync(join(mod, "scripts/.template-sync")));
  assert.match(readFileSync(join(mod, "scripts/.template-sync"), "utf8"), /^source: .*\nref: v0\.0\.1\ncommit: [0-9a-f]{40}\n/);
  sh(["--check"], mod, { SRC_REPO: src });
  rmSync(root, { recursive: true, force: true });
});

test("template-only tooling and module-local files are neither checked nor deleted", () => {
  const { root, src, mod } = fixture();
  const selfCheck = join(mod, "scripts/self-check-substitute.sh");
  if (existsSync(selfCheck)) writeFileSync(selfCheck, "# diverged on purpose\n");
  writeFileSync(join(mod, "scripts/module-local-helper.sh"), "#!/usr/bin/env bash\n");
  const out = sh(["--check"], mod, { SRC_REPO: src });
  assert.match(out, /in sync/);
  assert.match(out, /Present locally but not in the template.*module-local-helper\.sh/);
  sh([], mod, { SRC_REPO: src });
  assert.ok(existsSync(join(mod, "scripts/module-local-helper.sh")));
  rmSync(root, { recursive: true, force: true });
});

test("a sync record in the source and the one-time bootstrap are not propagated", () => {
  const { root, src, mod } = fixture();
  // A source whose scripts/ carries a sync record, as a module's own scripts/
  // does once synced, and a bootstrap that changed in the template.
  writeFileSync(join(src, "scripts/.template-sync"), "source: x\nref: main\ncommit: 0\n");
  writeFileSync(join(src, "scripts/first-run-bootstrap.sh"), "# changed in the template\n");
  git(["-c", "user.name=t", "-c", "user.email=t@t", "add", "."], src);
  git(["-c", "user.name=t", "-c", "user.email=t@t", "commit", "-q", "-m", "record"], src);
  const out = sh(["--ref", "main"], mod, { SRC_REPO: src });
  assert.doesNotMatch(out, /updated: scripts\/(\.template-sync|first-run-bootstrap\.sh)/);
  sh(["--check", "--ref", "main"], mod, { SRC_REPO: src }); // the module's own record is no drift
  rmSync(root, { recursive: true, force: true });
});

test("inside the template repository the script is a no-op", () => {
  const { root, src, mod } = fixture();
  git(["remote", "add", "origin", "https://github.com/medizininformatik-initiative/mii-kds-module-template.git"], mod);
  const out = sh(["--check"], mod, { SRC_REPO: src });
  assert.match(out, /template repository itself/);
  rmSync(root, { recursive: true, force: true });
});

// --- the latest release, Dependabot configuration and dev container (ADR 0016) ---

const commitAll = (cwd, msg) => {
  git(["-c", "user.name=t", "-c", "user.email=t@t", "add", "-A"], cwd);
  git(["-c", "user.name=t", "-c", "user.email=t@t", "commit", "-q", "--allow-empty", "-m", msg], cwd);
};
const DEPENDABOT = [
  "version: 2",
  "updates:",
  "  - package-ecosystem: github-actions",
  '    directory: "/"',
  "    target-branch: dev # updates land on the integration branch",
  "  # >>> template repository only",
  "  - package-ecosystem: devcontainers",
  '    directory: "/"',
  "    target-branch: dev",
  "  # <<< template repository only",
  "  # - package-ecosystem: bundler",
  "  #   target-branch: dev",
  "",
].join("\n");

test("without --ref the sync takes the latest release tag, not unreleased main", () => {
  const { root, src, mod } = fixture();
  const file = join(src, "scripts/convention-check.mjs");
  const base = readFileSync(file, "utf8");
  git(["tag", "v0.1.0"], src);
  writeFileSync(file, base + "\n// released in v0.2.0\n");
  commitAll(src, "release");
  git(["tag", "v0.2.0"], src);
  writeFileSync(file, base + "\n// on main, not released\n");
  commitAll(src, "unreleased");
  sh([], mod, { SRC_REPO: src });
  assert.match(readFileSync(join(mod, "scripts/convention-check.mjs"), "utf8"), /released in v0\.2\.0/);
  assert.match(readFileSync(join(mod, "scripts/.template-sync"), "utf8"), /^ref: v0\.2\.0$/m);
  rmSync(root, { recursive: true, force: true });
});

test("dependabot.yml: a module gets only the github-actions entry of the template's file", () => {
  const { root, src, mod } = fixture();
  mkdirSync(join(src, ".github"));
  cpSync(join(repoRoot, ".github/dependabot.yml"), join(src, ".github/dependabot.yml"));
  commitAll(src, "dependabot");
  commitAll(mod, "seed");
  git(["branch", "develop"], mod);
  sh(["--ref", "main", "--integration-branch", "develop"], mod, { SRC_REPO: src });
  const synced = readFileSync(join(mod, ".github/dependabot.yml"), "utf8");
  const ecosystems = [...synced.matchAll(/^\s*- package-ecosystem: (\S+)/gm)].map((m) => m[1]);
  assert.deepEqual(ecosystems, ["github-actions"]);
  rmSync(root, { recursive: true, force: true });
});

test("dependabot.yml: the integration branch is mandatory and never guessed", () => {
  const { root, src, mod } = fixture();
  mkdirSync(join(src, ".github"));
  writeFileSync(join(src, ".github/dependabot.yml"), DEPENDABOT);
  commitAll(src, "dependabot");
  commitAll(mod, "seed");
  git(["branch", "develop"], mod);
  git(["branch", "release/2027"], mod);
  const dst = join(mod, ".github/dependabot.yml");
  // no file, no argument: the sync stops before it writes anything
  assert.throws(() => sh(["--ref", "main"], mod, { SRC_REPO: src }), (e) => /No integration branch/.test(String(e.stdout)));
  assert.ok(!existsSync(dst));
  assert.ok(!existsSync(join(mod, "scripts/.template-sync")));
  // the first sync names the branch
  sh(["--ref", "main", "--integration-branch", "develop"], mod, { SRC_REPO: src });
  assert.match(readFileSync(dst, "utf8"), /^    target-branch: develop # updates land/m);
  // the part marked for the template repository only is left out
  assert.doesNotMatch(readFileSync(dst, "utf8"), /devcontainers|template repository only/);
  assert.match(readFileSync(dst, "utf8"), /package-ecosystem: github-actions/);
  // later runs keep the recorded branch without the argument
  sh(["--ref", "main"], mod, { SRC_REPO: src });
  assert.match(readFileSync(dst, "utf8"), /^    target-branch: develop/m);
  sh(["--check", "--ref", "main"], mod, { SRC_REPO: src });
  // the argument changes it; a branch name with a slash is written as it is
  sh(["--ref", "main", "--integration-branch", "release/2027"], mod, { SRC_REPO: src });
  assert.match(readFileSync(dst, "utf8"), /^    target-branch: release\/2027 # updates land/m);
  assert.match(readFileSync(dst, "utf8"), /^  #   target-branch: release\/2027$/m);
  // an invalid name is an error
  assert.throws(
    () => sh(["--ref", "main", "--integration-branch", "no branch"], mod, { SRC_REPO: src }),
    (e) => /not a valid branch name/.test(String(e.stdout)),
  );
  // a recorded branch that no longer exists is an error, and the line stays
  git(["branch", "-D", "release/2027"], mod);
  assert.throws(() => sh(["--ref", "main"], mod, { SRC_REPO: src }), (e) => /'release\/2027'.*does not exist/.test(String(e.stdout)));
  assert.match(readFileSync(dst, "utf8"), /^    target-branch: release\/2027/m);
  rmSync(root, { recursive: true, force: true });
});

test("the dev container is synced, and both extra files can be switched off", () => {
  const { root, src, mod } = fixture();
  mkdirSync(join(src, ".devcontainer"));
  writeFileSync(join(src, ".devcontainer/devcontainer.json"), '{ "name": "MII KDS Module IG" }\n');
  mkdirSync(join(src, ".github"));
  writeFileSync(join(src, ".github/dependabot.yml"), DEPENDABOT);
  commitAll(src, "devcontainer");
  sh(["--ref", "main"], mod, { SRC_REPO: src, ENABLE_DEVCONTAINER_SYNC: "false", ENABLE_DEPENDABOT_SYNC: "false" });
  assert.ok(!existsSync(join(mod, ".devcontainer/devcontainer.json")));
  assert.ok(!existsSync(join(mod, ".github/dependabot.yml")));
  commitAll(mod, "seed");
  const branch = git(["symbolic-ref", "--short", "HEAD"], mod).trim();
  assert.throws(() => sh(["--check", "--ref", "main", "--integration-branch", branch], mod, { SRC_REPO: src }), (e) => /missing: \.devcontainer\/devcontainer\.json/.test(String(e.stdout)));
  sh(["--ref", "main", "--integration-branch", branch], mod, { SRC_REPO: src });
  assert.equal(readFileSync(join(mod, ".devcontainer/devcontainer.json"), "utf8"), '{ "name": "MII KDS Module IG" }\n');
  sh(["--check", "--ref", "main"], mod, { SRC_REPO: src });
  rmSync(root, { recursive: true, force: true });
});

test("without a release tag the sync fails instead of falling back to main", () => {
  const { root, src, mod } = fixture();
  git(["tag", "-d", "v0.0.1"], src);
  assert.throws(() => sh([], mod, { SRC_REPO: src }), (e) => /has no release tag/.test(String(e.stdout)));
  assert.ok(!existsSync(join(mod, "scripts/.template-sync")));
  rmSync(root, { recursive: true, force: true });
});

test("a sync that replaces its own running script finishes", () => {
  const { root, src, mod } = fixture();
  // A release whose sync-scripts.sh differs from the module's running copy;
  // the padding shifts every byte, as any real change to the script does.
  const file = join(src, "scripts/sync-scripts.sh");
  const [shebang, ...rest] = readFileSync(file, "utf8").split("\n");
  writeFileSync(file, [shebang, ...Array(200).fill("# padding of the next release"), ...rest].join("\n"));
  commitAll(src, "release");
  git(["tag", "v0.0.2"], src);
  const out = execFileSync("bash", [join(mod, "scripts/sync-scripts.sh")], {
    cwd: mod, env: { ...process.env, SRC_REPO: src }, encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"], timeout: 60000,
  });
  assert.match(out, /updated: scripts\/sync-scripts\.sh/);
  assert.equal(out.match(/^Synced /gm)?.length, 1);
  assert.match(readFileSync(join(mod, "scripts/.template-sync"), "utf8"), /^ref: v0\.0\.2$/m);
  rmSync(root, { recursive: true, force: true });
});

test("a sync from the same release leaves the sync record alone", () => {
  const { root, src, mod } = fixture();
  sh([], mod, { SRC_REPO: src });
  const record = join(mod, "scripts/.template-sync");
  const old = readFileSync(record, "utf8").replace(/^synced: .*$/m, "synced: 2000-01-01T00:00:00Z");
  writeFileSync(record, old);
  sh([], mod, { SRC_REPO: src }); // nothing changed: no new date, no weekly sync PR
  assert.equal(readFileSync(record, "utf8"), old);
  rmSync(root, { recursive: true, force: true });
});

test("dependabot.yml: the integration branch must be an exact branch name on origin", () => {
  const { root, src, mod } = fixture();
  mkdirSync(join(src, ".github"));
  writeFileSync(join(src, ".github/dependabot.yml"), DEPENDABOT);
  commitAll(src, "dependabot");
  // origin has dev/v2024 but no v2024
  const origin = join(root, "origin.git");
  git(["init", "-q", "--bare", origin], root);
  commitAll(mod, "seed");
  git(["remote", "add", "origin", origin], mod);
  git(["push", "-q", "origin", "HEAD:refs/heads/dev/v2024"], mod);
  mkdirSync(join(mod, ".github"));
  writeFileSync(join(mod, ".github/dependabot.yml"), DEPENDABOT.replace(/dev/g, "v2024"));
  assert.throws(() => sh(["--ref", "main"], mod, { SRC_REPO: src }), (e) => /'v2024'.*does not exist/.test(String(e.stdout)));
  sh(["--ref", "main", "--integration-branch", "dev/v2024"], mod, { SRC_REPO: src });
  assert.match(readFileSync(join(mod, ".github/dependabot.yml"), "utf8"), /^    target-branch: dev\/v2024/m);
  rmSync(root, { recursive: true, force: true });
});

test("retired files: an unchanged copy is removed, a changed one is only reported", () => {
  const { root, src, mod } = fixture();
  const OLD = "#!/usr/bin/env bash\necho retired\n";
  const hash = (text) => {
    const f = join(root, "blob"); writeFileSync(f, text);
    return git(["hash-object", f], root).trim();
  };
  writeFileSync(join(src, "scripts/retired-files.txt"), `# test\n${hash(OLD)} old.sh\n${hash(OLD)} edited.sh\n`);
  commitAll(src, "retire");
  git(["tag", "v0.0.2"], src);
  writeFileSync(join(mod, "scripts/old.sh"), OLD); // a copy the template shipped
  writeFileSync(join(mod, "scripts/edited.sh"), OLD + "echo local change\n"); // changed in the module
  writeFileSync(join(mod, "scripts/own.sh"), OLD); // module-local, not listed
  assert.throws(() => sh(["--check"], mod, { SRC_REPO: src }), (e) => /retired: scripts\/old\.sh/.test(String(e.stdout)));
  const out = sh([], mod, { SRC_REPO: src });
  assert.match(out, /removed \(retired by the template\): scripts\/old\.sh/);
  assert.match(out, /changed here, left untouched: scripts\/edited\.sh/);
  assert.ok(!existsSync(join(mod, "scripts/old.sh")));
  assert.ok(existsSync(join(mod, "scripts/edited.sh")));
  assert.ok(existsSync(join(mod, "scripts/own.sh")));
  sh(["--check"], mod, { SRC_REPO: src });
  rmSync(root, { recursive: true, force: true });
});
