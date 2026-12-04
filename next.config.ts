import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Lets a phone on the same Wi-Fi open the dev server (e.g. http://192.168.x.x:3000).
  // Without it Next blocks the dev scripts and the page loads without JS.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*"],
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  async redirects() {
    // Old standalone services that are no longer sold, and the bare /for
    // segment, point to the services hub. (/services/advertising is a live
    // page again: ads are part of the «Про» tariff.)
    return [
      { source: "/services/chatbots", destination: "/services", permanent: true },
      { source: "/for", destination: "/services", permanent: false },
    ];
  },
};

export default nextConfig;
