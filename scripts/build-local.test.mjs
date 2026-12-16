// Guards scripts/build-local.sh's pin resolution: a local build must use the
// toolchain CI uses, read from where CI reads it, and fail loudly otherwise.
//
// The script runs with --print-pins against minimal fixture trees in a temp
// directory. The reusable-build case reads ci_build.yml from a file:// base
// (BUILD_LOCAL_RAW_BASE), so the test is fast, offline and side-effect free.
//
// Run with:  node --test scripts/build-local.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync, copyFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT = fileURLToPath(new URL("./build-local.sh", import.meta.url));

const PINS = (v, sha, sushi) =>
  `env:\n  PUBLISHER_VERSION: "${v}"\n  PUBLISHER_SHA256: "${sha}"\n  SUSHI_VERSION: "${sushi}"\n`;

/** A repo tree with scripts/build-local.sh and the given workflow files. */
function repo(files) {
  const root = mkdtempSync(join(tmpdir(), "build-local-"));
  mkdirSync(join(root, "scripts"));
  copyFileSync(SCRIPT, join(root, "scripts", "build-local.sh"));
  mkdirSync(join(root, ".github", "workflows"), { recursive: true });
  for (const [name, body] of Object.entries(files)) {
    writeFileSync(join(root, ".github", "workflows", name), body);
  }
  return root;
}

function run(root, env = {}) {
  return execFileSync("bash", [join(root, "scripts", "build-local.sh"), "--print-pins"], {
    encoding: "utf8",
    env: { ...process.env, ...env },
    stdio: ["ignore", "pipe", "pipe"],
  });
}

test("pins from the caller's own env: block win", () => {
  const root = repo({
    "ig-publisher.yml": `name: x\n${PINS("2.3.2", "aaa", "3.20.0")}`,
    "ci_build.yml": PINS("9.9.9", "zzz", "9.9.9"),
  });
  try {
    const out = run(root);
    assert.match(out, /^source=\.github\/workflows\/ig-publisher\.yml$/m);
    assert.match(out, /^PUBLISHER_VERSION=2\.3\.2$/m);
    assert.match(out, /^PUBLISHER_SHA256=aaa$/m);
    assert.match(out, /^SUSHI_VERSION=3\.20\.0$/m);
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test("a thin caller reads ci_build.yml at exactly the pinned ref", () => {
  const raw = mkdtempSync(join(tmpdir(), "build-local-raw-"));
  const dir = join(raw, "org", "tmpl", "0fe43b73", ".github", "workflows");
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "ci_build.yml"), PINS("3.0.11", "bbb", "3.21.1"));
  const root = repo({
    "ig-publisher.yml":
      "jobs:\n  build:\n    uses: org/tmpl/.github/workflows/ci_build.yml@0fe43b73 # v0.15.0\n    secrets: inherit\n",
  });
  try {
    const out = run(root, { BUILD_LOCAL_RAW_BASE: `file://${raw}` });
    assert.match(out, /^source=org\/tmpl ci_build\.yml@0fe43b73$/m);
    assert.match(out, /^PUBLISHER_VERSION=3\.0\.11$/m);
    assert.match(out, /^SUSHI_VERSION=3\.21\.1$/m);
  } finally {
    rmSync(root, { recursive: true, force: true });
    rmSync(raw, { recursive: true, force: true });
  }
});

test("without a caller, the local ci_build.yml is used (the template itself)", () => {
  const root = repo({ "ci_build.yml": PINS("3.0.11", "ccc", "3.21.1") });
  try {
    const out = run(root);
    assert.match(out, /^source=\.github\/workflows\/ci_build\.yml$/m);
    assert.match(out, /^PUBLISHER_SHA256=ccc$/m);
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test("a missing pin is an error, never a fallback to latest", () => {
  const root = repo({ "ig-publisher.yml": 'env:\n  PUBLISHER_VERSION: "3.0.11"\n' });
  try {
    assert.throws(() => run(root), (err) => /no PUBLISHER_SHA256 pin/.test(String(err.stderr)));
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test("an unreachable reusable build is an error", () => {
  const root = repo({
    "ig-publisher.yml": "jobs:\n  build:\n    uses: org/tmpl/.github/workflows/ci_build.yml@deadbeef\n",
  });
  try {
    assert.throws(
      () => run(root, { BUILD_LOCAL_RAW_BASE: "file:///nonexistent" }),
      (err) => /could not fetch/.test(String(err.stderr)),
    );
  } finally { rmSync(root, { recursive: true, force: true }); }
});
