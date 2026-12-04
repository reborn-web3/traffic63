// Локальный просмотр собранного сайта: `npm run preview` (после `npm run build`).
// Повторяет логику бакета Object Storage в режиме «веб-сайт»:
//   /path/            → out/path/index.html
//   /file.ext         → out/file.ext
//   /path (без слэша) → 302 на /path/, если есть out/path/index.html
//   иначе             → out/404.html со статусом 404
import fs from "node:fs";
import http from "node:http";
import path from "node:path";

const root = path.resolve(process.argv[2] ?? "out");
const port = Number(process.env.PORT ?? 4173);

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};

function isFile(p) {
  try {
    return fs.statSync(p).isFile();
  } catch {
    return false;
  }
}

function send(res, status, file) {
  res.writeHead(status, { "Content-Type": TYPES[path.extname(file)] ?? "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
}

http
  .createServer((req, res) => {
    const url = new URL(req.url ?? "/", "http://localhost");
    let pathname;
    try {
      pathname = decodeURIComponent(url.pathname);
    } catch {
      pathname = "/";
    }
    const target = path.join(root, pathname);
    if (!target.startsWith(root)) return send(res, 404, path.join(root, "404.html"));

    if (pathname.endsWith("/")) {
      const index = path.join(target, "index.html");
      if (isFile(index)) return send(res, 200, index);
    } else if (isFile(target)) {
      return send(res, 200, target);
    } else if (isFile(path.join(target, "index.html"))) {
      res.writeHead(302, { Location: `${url.pathname}/${url.search}` });
      return res.end();
    }
    send(res, 404, path.join(root, "404.html"));
  })
  .listen(port, () => console.log(`out/ → http://localhost:${port}`));
