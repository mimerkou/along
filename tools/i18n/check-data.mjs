/* along. — English data check (Stage 12.2)
   Loads shared/experiences.js and shared/along-data.js as an English page would (/en/…) and fails when any Greek text is
   left in the English view of an entry (a missing i18n.en field would otherwise show nothing, never Greek: this makes the
   gap visible before it ships). Also lists the entries that the English pages leave out (no English title).
   Run after any change to the experiences:  node tools/i18n/check-data.mjs */
import { readFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../../", import.meta.url);
const ctx = { window: {}, location: { pathname: "/en/trips/" }, Intl, Date, Math };
ctx.window.location = ctx.location;
for (const f of ["shared/experiences.js", "shared/along-data.js"]) vm.runInNewContext(readFileSync(new URL(f, root), "utf8"), ctx);
const raw = ctx.window.ALONG_EXPERIENCES, en = ctx.window.AlongData.all;
const GREEK = /[Ͱ-Ͽἀ-῿]/;
const bad = [];
const walk = (v, path) => {
  if (typeof v === "string") { if (GREEK.test(v)) bad.push(`${path}: ${v.slice(0, 70)}`); return; }
  if (Array.isArray(v)) return v.forEach((x, i) => walk(x, `${path}[${i}]`));
  if (v && typeof v === "object") for (const k of Object.keys(v)) if (k !== "i18n") walk(v[k], `${path}.${k}`);
};
en.forEach((x) => walk(x, x.slug));
const skipped = raw.filter((x) => !en.some((e) => e.id === x.id)).map((x) => x.slug);
if (skipped.length) console.log(`· not in English (no i18n.en.title): ${skipped.join(", ")}`);
if (bad.length) { console.error(`✗ Greek text in the English view (${bad.length}):\n  ` + bad.join("\n  ")); process.exit(1); }
console.log(`✓ ${en.length}/${raw.length} experiences fully translated (no Greek in the English view)`);
