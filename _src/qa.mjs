// QA for generated pages. Run: node _src/qa.mjs
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const pages = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    if (f.startsWith(".") || f === "_src" || f === "node_modules") continue;
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (f.endsWith(".html")) pages.push(p);
  }
})(ROOT);

const errors = [];
const titles = new Map(), descs = new Map();
const rel = (p) => p.slice(ROOT.length).replace(/\\/g, "/");
const resolveUrl = (href, from) => {
  let u = href.split("#")[0].split("?")[0];
  if (!u) return null;
  if (!u.startsWith("/")) u = join(dirname(rel(from)), u).replace(/\\/g, "/");
  let f = join(ROOT, u);
  if (u.endsWith("/")) f = join(f, "index.html");
  return f;
};

for (const file of pages) {
  const html = readFileSync(file, "utf8");
  const name = rel(file);
  const err = (m) => errors.push(`${name}: ${m}`);

  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) err(`expected 1 <h1>, found ${h1}`);

  for (const tag of html.match(/<img\b[^>]*>/g) || []) {
    for (const a of ["alt", "width", "height"]) if (!new RegExp(`\\s${a}=`).test(tag)) err(`img missing ${a}: ${tag}`);
  }

  for (const [, attr, url] of html.matchAll(/\s(href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:|data:|#)/.test(url)) continue;
    const f = resolveUrl(url, file);
    if (f && !existsSync(f)) err(`broken ${attr}: ${url}`);
    const hash = url.split("#")[1];
    if (hash && f && existsSync(f) && !readFileSync(f, "utf8").includes(`id="${hash}"`)) err(`missing anchor: ${url}`);
  }

  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(json); } catch (e) { err("JSON-LD does not parse: " + e.message); }
  }

  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1];
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  if (!title) err("missing <title>"); else { if (titles.has(title)) err(`duplicate title with ${titles.get(title)}`); titles.set(title, name); }
  if (!desc) err("missing description"); else { if (descs.has(desc)) err(`duplicate description with ${descs.get(desc)}`); descs.set(desc, name); }
  if (!/rel="canonical"/.test(html)) err("missing canonical");
  if (!/og:image/.test(html)) err("missing og:image");
  if (/lorem|ipsum|TODO|\[[A-Z ]{3,}\]/.test(html.replace(/<script[\s\S]*?<\/script>/g, ""))) err("placeholder text found");
}

console.log(`Checked ${pages.length} pages.`);
if (errors.length) { console.error("✗ " + errors.length + " problem(s):\n  " + errors.join("\n  ")); process.exit(1); }
console.log("✓ All checks passed: one H1 per page, images sized with alt, links resolve, JSON-LD parses, titles and descriptions unique.");
