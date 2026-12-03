// Tells Bing (and other IndexNow engines) which pages changed after a deploy.
// Usage: node scripts/indexnow.mjs            -> every URL in out/sitemap.xml
//        node scripts/indexnow.mjs /blog /about -> only these paths
// The key file public/<key>.txt must be live on owlsey.com first.
import { readFileSync } from "node:fs";

const HOST = "owlsey.com";
const KEY = "7f005e596e5f5618d969eaf47d2999e7";

const paths = process.argv.slice(2);
const urlList = paths.length
  ? paths.map((p) => `https://${HOST}${p.startsWith("/") ? p : `/${p}`}`)
  : [...readFileSync(new URL("../out/sitemap.xml", import.meta.url), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} — ${urlList.length} URLs`);
if (!res.ok) process.exit(1);
