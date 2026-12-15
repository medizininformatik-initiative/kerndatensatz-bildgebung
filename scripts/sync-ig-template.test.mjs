// sync-ig-template.test.mjs — the vendored IG template mirrors the latest
// release of ig-template-mii-kds, never unreleased content (ADR 0016).
// Offline: a throw-away template repository and module; nothing touches the
// real repository.
// Run with:  node --test scripts/sync-ig-template.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT = fileURLToPath(new URL("./sync-ig-template.sh", import.meta.url));
const git = (args, cwd) => execFileSync("git", args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
const commit = (cwd, msg) => {
  git(["-c", "user.name=t", "-c", "user.email=t@t", "add", "-A"], cwd);
  git(["-c", "user.name=t", "-c", "user.email=t@t", "commit", "-q", "-m", msg], cwd);
};
const version = (dir, v) => writeFileSync(join(dir, "package/package.json"), JSON.stringify({ name: "de.medizininformatikinitiative.template", version: v }) + "\n");

// A template repository with the releases v1.3.0 and v1.4.0 and an unreleased
// commit on main, and a module whose scripts/ holds the sync script.
function fixture() {
  const root = mkdtempSync(join(tmpdir(), "sync-ig-template-"));
  const src = join(root, "ig-template-mii-kds");
  mkdirSync(join(src, "package"), { recursive: true });
  mkdirSync(join(src, "includes"));
  writeFileSync(join(src, "includes/fragment.html"), "<p>1</p>\n");
  version(src, "1.3.0");
  git(["init", "-q", "-b", "main"], src);
  commit(src, "1.3.0");
  git(["tag", "v1.3.0"], src);
  version(src, "1.4.0");
  commit(src, "1.4.0");
  git(["tag", "v1.4.0"], src);
  version(src, "1.5.0-dev");
  commit(src, "unreleased");
  const mod = join(root, "module");
  mkdirSync(join(mod, "scripts"), { recursive: true });
  writeFileSync(join(mod, "scripts/sync-ig-template.sh"), readFileSync(SCRIPT));
  const sh = (args) =>
    execFileSync("bash", [join(mod, "scripts/sync-ig-template.sh"), ...args], {
      cwd: mod,
      encoding: "utf8",
      env: { ...process.env, SRC_REPO: src, GIT_TERMINAL_PROMPT: "0" },
    });
  const vendored = () => JSON.parse(readFileSync(join(mod, "ig-template/package/package.json"), "utf8")).version;
  return { root, src, mod, sh, vendored };
}

test("without --ref the mirror takes the latest release, not unreleased main", () => {
  const { root, mod, sh, vendored } = fixture();
  sh([]);
  assert.equal(vendored(), "1.4.0");
  const readme = readFileSync(join(mod, "ig-template/README.md"), "utf8");
  assert.match(readme, /at commit `[0-9a-f]{40}` \(`v1\.4\.0`\)/);
  // modules still run older copies of sync-ig-template.yml; they read the
  // commit with this pattern (v0.15.0), so the wording must keep matching it
  assert.match(readme, /at commit `[0-9a-f]{7,}`/);
  assert.match(sh(["--check"]), /in sync/);
  rmSync(root, { recursive: true, force: true });
});

test("--ref vendors a branch on purpose (the template repository mirrors dev)", () => {
  const { root, sh, vendored } = fixture();
  sh(["--ref", "main"]);
  assert.equal(vendored(), "1.5.0-dev");
  rmSync(root, { recursive: true, force: true });
});

test("without a release tag, or with a ref that does not exist, the sync fails", () => {
  const { root, src, mod, sh } = fixture();
  assert.throws(() => sh(["--ref", "no-such-ref"]));
  assert.ok(!existsSync(join(mod, "ig-template")), "nothing vendored from a fallback branch");
  git(["tag", "-d", "v1.3.0"], src);
  git(["tag", "-d", "v1.4.0"], src);
  assert.throws(() => sh([]), (e) => /has no release tag/.test(String(e.stdout)));
  assert.ok(!existsSync(join(mod, "ig-template")));
  rmSync(root, { recursive: true, force: true });
});
