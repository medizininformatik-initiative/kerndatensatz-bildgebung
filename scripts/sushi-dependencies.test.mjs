// Guards scripts/sushi-dependencies.mjs — the shared reader of
// sushi-config.yaml's `dependencies:` block (#95). Every form SUSHI accepts
// must come back under the dependency's own name; no long-form key (version,
// uri, reason) may ever be mistaken for a dependency.
//
// Run with:  node --test scripts/sushi-dependencies.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readSushiDependencies, yamlScalar } from "./sushi-dependencies.mjs";

const IHE_URI =
  "http://fhir.de/packages/de.ihe-d.terminology/ImplementationGuide/de.ihe-d.terminology";

const ALL_FORMS = `id: example
dependencies:
  de.basisprofil.r4: 1.6.0
  # hl7.fhir.uv.crmi: 1.0.0    (commented out — skipped)
  de.ihe-d.terminology:
    version: 3.0.1
    uri: ${IHE_URI}

  some.floating.long:
    version: current
  uri.first.long:   # a comment after the key
    uri: http://example.org/ImplementationGuide/uri.first.long
    version: "4.0.0"
  hl7.fhir.uv.crmi: { version: 2.0.0, uri: http://hl7.org/fhir/uv/crmi/ImplementationGuide/hl7.fhir.uv.crmi }
  quoted.short: "1.2.3" # trailing comment
  "quoted.key": '5.0.0'
  hl7.fhir.uv.xver-r5.r4: 0.2.0 # trailing comment
pages:
  index.md: {}
`;

test("reads every SUSHI form under the dependency's own name", () => {
  assert.deepEqual(readSushiDependencies(ALL_FORMS), [
    { name: "de.basisprofil.r4", version: "1.6.0" },
    { name: "de.ihe-d.terminology", version: "3.0.1" },
    { name: "some.floating.long", version: "current" },
    { name: "uri.first.long", version: "4.0.0" },
    { name: "hl7.fhir.uv.crmi", version: "2.0.0" },
    { name: "quoted.short", version: "1.2.3" },
    { name: "quoted.key", version: "5.0.0" },
    { name: "hl7.fhir.uv.xver-r5.r4", version: "0.2.0" },
  ]);
});

test("no long-form key is ever reported as a dependency", () => {
  const names = readSushiDependencies(ALL_FORMS).map((d) => d.name);
  for (const key of ["version", "uri", "reason", "index.md"]) {
    assert.equal(names.includes(key), false, `${key} leaked as a dependency`);
  }
});

test("a long-form entry without version: comes back with an empty version", () => {
  const yaml = "dependencies:\n  no.version:\n    uri: http://example.org\n  next.dep: 1.0.0\n";
  assert.deepEqual(readSushiDependencies(yaml), [
    { name: "no.version", version: "" },
    { name: "next.dep", version: "1.0.0" },
  ]);
});

test("CRLF line endings and a 4-space indent read the same", () => {
  const yaml = "dependencies:\r\n    a.b:\r\n        version: 1.2.3\r\n    c.d: 4.5.6\r\nname: x\r\n";
  assert.deepEqual(readSushiDependencies(yaml), [
    { name: "a.b", version: "1.2.3" },
    { name: "c.d", version: "4.5.6" },
  ]);
});

test("no dependencies block, or no text at all, gives an empty list", () => {
  assert.deepEqual(readSushiDependencies("id: x\nname: y\n"), []);
  assert.deepEqual(readSushiDependencies(undefined), []);
  // `dependencies` as a nested key of something else is not the block
  assert.deepEqual(readSushiDependencies("parameters:\n  dependencies: 1.0.0\n"), []);
});

test("yamlScalar: quotes end the value, a hash inside them is content", () => {
  assert.equal(yamlScalar(' "1.2.3" # c'), "1.2.3");
  assert.equal(yamlScalar("'a # b'"), "a # b");
  assert.equal(yamlScalar("1.2.3 # c"), "1.2.3");
  assert.equal(yamlScalar("current"), "current");
});
