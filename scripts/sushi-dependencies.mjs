// sushi-dependencies.mjs — the one reader of sushi-config.yaml's
// `dependencies:` block, shared by convention-check.mjs (M7), check-updates.mjs
// and, through it, meta-pin-drift.mjs. Keep SUSHI's syntax in one place.
//
// SUSHI accepts three forms for an entry; all three are read:
//
//   dependencies:
//     de.basisprofil.r4: 1.5.4                  # short form (quotes allowed)
//     de.ihe-d.terminology:                     # long form: needed when a
//       version: 3.0.1                          # package ships no
//       uri: http://fhir.de/packages/de.ihe-d.terminology/ImplementationGuide/de.ihe-d.terminology
//     hl7.fhir.uv.crmi: { version: 2.0.0 }      # long form, inline
//
// Without the `uri`, SUSHI writes the bare package canonical into
// ImplementationGuide.dependsOn.uri and the IG Publisher reports
// IG_DEPENDENCY_DIRECT (#95). Other long-form keys (uri, reason, id, …) are
// not versions and are skipped.
//
// Zero npm dependencies (no YAML library): Node 22 built-ins only, like the
// scripts that import it.

/**
 * A YAML scalar: a quoted value ends at its matching quote (a ` #` inside the
 * quotes is content); an unquoted value ends at a ` # comment`.
 */
export function yamlScalar(raw) {
  let v = raw.trim();
  const q = v[0];
  if (q === '"' || q === "'") {
    const end = v.indexOf(q, 1);
    if (end > 0) return v.slice(1, end);
  }
  const c = v.search(/(^|\s+)#/);
  if (c >= 0) v = v.slice(0, c).trim();
  return v;
}

/** `version` from an inline map such as `{ version: 2.0.0, uri: http://… }`. */
function inlineVersion(map) {
  const m = map.match(/[{,]\s*["']?version["']?\s*:\s*("[^"]*"|'[^']*'|[^,}]*)/);
  return m ? yamlScalar(m[1]) : "";
}

/**
 * Read the `dependencies:` block as an array of { name, version }, in file
 * order. Every entry is returned, floating labels (`current`) included, so
 * callers decide what counts as a pin. `version` is "" when an entry has none.
 * The block ends at the first non-indented line.
 */
export function readSushiDependencies(yamlText) {
  const out = [];
  if (typeof yamlText !== "string") return out;
  let inBlock = false;
  let entryIndent = null; // indent of the entry lines; deeper lines belong to the entry above
  let pending = null; // long-form entry whose `version:` is still to come
  for (const line of yamlText.split(/\r?\n/)) {
    if (/^dependencies:\s*(#.*)?$/.test(line)) {
      inBlock = true;
      continue;
    }
    if (!inBlock) continue;
    if (line.trim() === "" || line.trimStart().startsWith("#")) continue;
    if (/^\S/.test(line)) break; // dedent: the block ended
    const indent = line.length - line.trimStart().length;
    if (entryIndent !== null && indent > entryIndent) {
      const v = line.match(/^\s+["']?version["']?\s*:(.*)$/);
      if (pending && v) pending.version = yamlScalar(v[1]);
      continue;
    }
    const m = line.match(/^(\s+)(["']?)([A-Za-z0-9._-]+)\2\s*:(.*)$/);
    if (!m) continue;
    entryIndent = m[1].length;
    const value = m[4].trim();
    const entry = { name: m[3], version: "" };
    out.push(entry);
    pending = null;
    if (value.startsWith("{")) entry.version = inlineVersion(value);
    else if (value === "" || value.startsWith("#")) pending = entry;
    else entry.version = yamlScalar(value);
  }
  return out;
}
