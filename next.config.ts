import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  images: {
    // Browser picks AVIF/WebP where supported; sized variants per device.
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        // Mascot/logo assets in /public: cache 1 day, revalidate in background.
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
