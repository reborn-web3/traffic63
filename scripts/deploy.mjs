// Заливка out/ в бакет Yandex Object Storage: `npm run deploy` (после `npm run build`).
// Используется и в CI (.github/workflows/deploy.yml), и локально.
//
// Почему свой скрипт, а не `aws s3 sync`: Object Storage не сжимает ответы сам. Чтобы HTML, JS
// и CSS шли по сети сжатыми, мы заранее сжимаем их gzip и кладём с `Content-Encoding: gzip`.
// sync так не умеет (и сравнивал бы размеры сжатых файлов с несжатыми).
//
// Порядок:
//   1. _next/static/* — файлы с хэшем в имени → кэш на год (immutable). Заливаем первыми:
//      новые чанки должны появиться раньше HTML, который на них ссылается.
//   2. Остальное: HTML и *.txt навигации — no-cache (браузер сверяется по ETag, публикация видна
//      сразу); картинки, видео, шрифты из public/ — кэш на сутки.
//   3. Удаляем объекты, которых больше нет в out/ (страницы и чанки прошлых сборок).
// Неизменившиеся файлы не перезаливаются: сравнение по MD5 тела (= ETag объекта).
//
// Окружение: BUCKET, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY (ключ сервисного аккаунта
// с доступом только к этому бакету). DRY_RUN=1 — только показать, что будет сделано.

import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { gzipSync, constants as zlib } from "node:zlib";
import {
  S3Client,
  ListObjectsV2Command,
  PutObjectCommand,
  DeleteObjectsCommand,
} from "@aws-sdk/client-s3";

const OUT = path.resolve(process.argv[2] ?? "out");
const BUCKET = process.env.BUCKET;
const DRY_RUN = process.env.DRY_RUN === "1";

if (!BUCKET) throw new Error("BUCKET не задан");
if (!fs.existsSync(path.join(OUT, "index.html"))) throw new Error(`${OUT}/index.html нет — сначала npm run build`);

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".webmanifest": "application/manifest+json",
};
/** Сжимаем только текст: картинки, видео и woff2 уже сжаты. */
const COMPRESSIBLE = new Set([".html", ".txt", ".js", ".mjs", ".css", ".json", ".xml", ".svg", ".ico", ".webmanifest"]);

const IMMUTABLE = "public, max-age=31536000, immutable";
const NO_CACHE = "no-cache";
const ONE_DAY = "public, max-age=86400";

function cacheControl(key, ext) {
  if (key.startsWith("_next/static/")) return IMMUTABLE;
  if (ext === ".html" || ext === ".txt" || ext === ".xml") return NO_CACHE;
  return ONE_DAY;
}

function listFiles(dir) {
  return fs
    .readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((e) => e.isFile())
    .map((e) => path.join(e.parentPath, e.name));
}

function prepare(file) {
  const key = path.relative(OUT, file).split(path.sep).join("/");
  const ext = path.extname(file).toLowerCase();
  let body = fs.readFileSync(file);
  const gzip = COMPRESSIBLE.has(ext) && body.length > 512;
  // gzip из node детерминирован (mtime в заголовке = 0): одинаковый файл → одинаковый MD5.
  if (gzip) body = gzipSync(body, { level: zlib.Z_BEST_COMPRESSION });
  return {
    key,
    body,
    md5: createHash("md5").update(body).digest("hex"),
    contentType: TYPES[ext] ?? "application/octet-stream",
    cacheControl: cacheControl(key, ext),
    gzip,
  };
}

const s3 = new S3Client({
  region: "ru-central1",
  endpoint: "https://storage.yandexcloud.net",
  // Новые версии SDK по умолчанию шлют контрольные суммы CRC; S3-совместимым хранилищам
  // это не всегда нравится — только там, где обязательно.
  requestChecksumCalculation: "WHEN_REQUIRED",
  responseChecksumValidation: "WHEN_REQUIRED",
});

async function listRemote() {
  const remote = new Map();
  let token;
  do {
    const r = await s3.send(new ListObjectsV2Command({ Bucket: BUCKET, ContinuationToken: token }));
    for (const o of r.Contents ?? []) remote.set(o.Key, (o.ETag ?? "").replaceAll('"', ""));
    token = r.IsTruncated ? r.NextContinuationToken : undefined;
  } while (token);
  return remote;
}

async function upload(items, remote) {
  let uploaded = 0;
  const queue = items.filter((it) => remote.get(it.key) !== it.md5);
  const worker = async () => {
    for (let it = queue.shift(); it; it = queue.shift()) {
      if (!DRY_RUN) {
        await s3.send(
          new PutObjectCommand({
            Bucket: BUCKET,
            Key: it.key,
            Body: it.body,
            ContentType: it.contentType,
            CacheControl: it.cacheControl,
            ContentEncoding: it.gzip ? "gzip" : undefined,
          }),
        );
      }
      uploaded += 1;
    }
  };
  await Promise.all(Array.from({ length: 8 }, worker));
  return uploaded;
}

const items = listFiles(OUT).map(prepare);
const remote = await listRemote();
const local = new Set(items.map((it) => it.key));
const isStatic = (it) => it.key.startsWith("_next/static/");

const n1 = await upload(items.filter(isStatic), remote);
console.log(`1/3 _next/static: залито ${n1}`);
const n2 = await upload(items.filter((it) => !isStatic(it)), remote);
console.log(`2/3 страницы и файлы: залито ${n2}`);

const stale = [...remote.keys()].filter((key) => !local.has(key));
for (let i = 0; i < stale.length; i += 1000) {
  const chunk = stale.slice(i, i + 1000);
  if (!DRY_RUN) {
    await s3.send(
      new DeleteObjectsCommand({ Bucket: BUCKET, Delete: { Objects: chunk.map((Key) => ({ Key })), Quiet: true } }),
    );
  }
}
console.log(`3/3 удалено устаревших: ${stale.length}`);

const raw = items.reduce((sum, it) => sum + fs.statSync(path.join(OUT, it.key)).size, 0);
const sent = items.reduce((sum, it) => sum + it.body.length, 0);
console.log(`Файлов: ${items.length}, ${(raw / 1e6).toFixed(1)} МБ → ${(sent / 1e6).toFixed(1)} МБ в бакете${DRY_RUN ? " (DRY_RUN)" : ""}`);
