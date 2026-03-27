import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ── Portfolio Config ──────────────────────────────────────────────
  // Optimization settings for production
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
