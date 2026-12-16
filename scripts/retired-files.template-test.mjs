// Template-contract test: scripts/retired-files.txt lists every version of
// every file this repository has removed from scripts/, so that
// sync-scripts.sh can remove unchanged copies of them in modules.
//
// TEMPLATE REPO ONLY (hence `.template-test.mjs`): it reads this repository's
// git history, which a module does not have. It skips in a shallow clone, such
// as the default CI checkout; run it locally after removing a file from
// scripts/:  node --test scripts/retired-files.template-test.mjs
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import test from "node:test";

const repository = fileURLToPath(new URL("../", import.meta.url));
const git = (args) => execFileSync("git", args, { cwd: repository, encoding: "utf8" });
const listed = () =>
  readFileSync(new URL("./retired-files.txt", import.meta.url), "utf8")
    .split("\n")
    .filter((line) => line.trim() && !line.startsWith("#"));

test("no retired file is still shipped in scripts/", () => {
  for (const line of listed()) {
    const [sha, rel] = line.split(" ");
    assert.match(sha, /^[0-9a-f]{40}$/, `retired-files.txt: "${line}" is not "<sha> <path>"`);
    assert.ok(!existsSync(new URL(`./${rel}`, import.meta.url)), `scripts/${rel} is listed as retired but exists`);
  }
});

const shallow = (() => {
  try {
    return git(["rev-parse", "--is-shallow-repository"]).trim() === "true";
  } catch {
    return true; // not a git checkout
  }
})();

test("retired-files.txt lists every version of every file removed from scripts/", { skip: shallow && "shallow clone, no history" }, () => {
  const removed = [...new Set(git(["log", "--no-renames", "--diff-filter=D", "--name-only", "--format=", "HEAD", "--", "scripts/"]).split("\n").filter(Boolean))]
    .filter((path) => !existsSync(new URL(`../${path}`, import.meta.url)));
  const expected = removed
    .flatMap((path) =>
      git(["log", "--no-renames", "--raw", "--no-abbrev", "--format=", "HEAD", "--", path])
        .split("\n")
        .filter(Boolean)
        .flatMap((raw) => raw.split(/\s+/).slice(2, 4))
        .filter((sha) => !/^0{40}$/.test(sha))
        .map((sha) => `${sha} ${path.replace(/^scripts\//, "")}`),
    )
    .filter((line, i, all) => all.indexOf(line) === i)
    .sort((a, b) => a.split(" ")[1].localeCompare(b.split(" ")[1]) || a.localeCompare(b));
  assert.deepEqual(listed(), expected, `scripts/retired-files.txt should list exactly:\n${expected.join("\n")}`);
});
