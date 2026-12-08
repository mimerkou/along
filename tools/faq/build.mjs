// along. — writes the static /faq/ markup from shared/faq.js (Stage 11.1).
// Run after any change to shared/faq.js:  node tools/faq/build.mjs
// The browser re-renders from the same data when the signature differs, so the page never shows stale content.
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import vm from "node:vm";

const root = new URL("../../", import.meta.url);
const require = createRequire(import.meta.url);
const ctx = { window: {}, module: { exports: {} } };
vm.runInNewContext(readFileSync(new URL("shared/faq.js", root), "utf8"), ctx);
const { render } = require(new URL("faq/faq-render.js", root).pathname);
const out = render(ctx.window.ALONG_FAQ_CATEGORIES, ctx.window.ALONG_FAQ);

const file = new URL("faq/index.html", root);
let html = readFileSync(file, "utf8");
const put = (name, content) => {
  const re = new RegExp(`(<!-- faq:${name} -->)[\\s\\S]*?(<!-- /faq:${name} -->)`);
  if (!re.test(html)) throw new Error(`marker faq:${name} missing`);
  html = html.replace(re, `$1\n${content}\n$2`);
};
put("nav", out.nav);
put("body", out.body);
html = html.replace(/<div class="fx-main" data-fx-body[^>]*>/, `<div class="fx-main" data-fx-body data-fx-sig="${out.sig}">`);
writeFileSync(file, html);
console.log(`faq/index.html: ${out.count} questions in ${out.groups} categories (sig ${out.sig})`);
