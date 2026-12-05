"use strict";
/* خادم تطوير محلي يحاكي توجيه Vercel (ملفات ثابتة + دوال /api + مسار /g/:id).
   التشغيل:  DATABASE_URL=... node dev-server.js   ثم افتح http://localhost:3000 */
const http = require("http");
const fs = require("fs");
const path = require("path");
const url = require("url");

const ROOT = __dirname;
const PORT = process.env.PORT || 3000;
const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8", ".webmanifest": "application/manifest+json",
  ".svg": "image/svg+xml", ".png": "image/png", ".txt": "text/plain; charset=utf-8",
  ".glb": "model/gltf-binary", ".md": "text/markdown; charset=utf-8"
};

const createHandler = require("./api/gifts.js");
const readHandler = require("./api/gifts/[id].js");

function serveFile(res, file) {
  fs.readFile(file, (e, d) => {
    if (e) { res.writeHead(404, { "content-type": "text/plain; charset=utf-8" }); res.end("غير موجود"); return; }
    res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" });
    res.end(d);
  });
}

const server = http.createServer(async (req, res) => {
  const u = url.parse(req.url, true);
  const p = decodeURIComponent(u.pathname);

  if (p === "/api/gifts") { await createHandler(req, res); return; }
  const m = p.match(/^\/api\/gifts\/([^/]+)$/);
  if (m) { req.query = { id: m[1] }; await readHandler(req, res); return; }
  if (/^\/g\/[^/]+$/.test(p)) { serveFile(res, path.join(ROOT, "index.html")); return; }

  const file = path.join(ROOT, p === "/" ? "index.html" : p);
  if (!file.startsWith(ROOT)) { res.writeHead(403); res.end(); return; }
  serveFile(res, file);
});

server.listen(PORT, () => console.log("http://localhost:" + PORT));
