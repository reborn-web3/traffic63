import type { NextConfig } from "next";

// Сайт — чистая статика: `next build` кладёт готовый сайт в out/, который заливается в бакет
// Object Storage (ARCHITECTURE.md в корне traffic63). Поэтому здесь нельзя использовать
// серверные возможности Next: ISR (revalidate), redirects/rewrites/headers, Server Actions,
// cookies, Draft Mode, proxy. Редиректы старых URL — правилами маршрутизации бакета
// (deploy/bucket-website.json).
const nextConfig: NextConfig = {
  output: "export",
  // /blog/post/ → out/blog/post/index.html: именно так бакет отдаёт страницы.
  trailingSlash: true,
  // Оптимизатора картинок в статике нет — картинки готовим заранее (webp).
  images: { unoptimized: true },
  // Lets a phone on the same Wi-Fi open the dev server (e.g. http://192.168.x.x:3000).
  // Without it Next blocks the dev scripts and the page loads without JS.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*"],
};

export default nextConfig;
