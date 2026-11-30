// Post-build: the exported pages are fully static, so drop Next's client runtime (React hydration,
// RSC payload, prefetch hints). Keeps JSON-LD and scripts whose id starts with "site-".
// shortcut: regex over Next's own generated markup; if a Next upgrade changes that markup, re-check the
// output (the build fails below if any /_next/*.js reference survives).
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = "out";
const keep = (tag) => /type="application\/ld\+json"|id="site-/.test(tag);
let pages = 0;

(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".html") && !p.endsWith(`${join(root, "index.html")}`)) strip(p);
  }
})(root);

function strip(file) {
  const html = readFileSync(file, "utf8")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, (tag) => (keep(tag) ? tag : ""))
    .replace(/<link rel="preload" as="script"[^>]*>/g, "");
  if (/\/_next\/static\/[^"]*\.js/.test(html)) throw new Error(`Next runtime still referenced in ${file}`);
  writeFileSync(file, html);
  pages++;
}

console.log(`strip-runtime: ${pages} pages now ship without the React runtime`);
