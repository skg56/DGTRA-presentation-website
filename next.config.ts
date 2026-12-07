import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Slides are served as AVIF/WebP instead of the ~1 MB source PNGs.
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
  },
  async headers() {
    // Narration audio and captions never change between deploys of the same file name.
    return [
      {
        source: "/media/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },
};

export default nextConfig;
