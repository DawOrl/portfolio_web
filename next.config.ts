import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Vercel restores .next/cache before each build; on 2026-12-03 the warm
    // Turbopack cache shipped stale globals.css under its old hashed name, so
    // the CDN kept serving the old file. The site is small: build cold.
    turbopackFileSystemCacheForBuild: false,
  },
  images: {
    qualities: [75, 95],
  },
  async redirects() {
    return [
      {
        source: "/realizacje/zbychu-garage",
        destination: "/realizacje/topauto-serwis",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
