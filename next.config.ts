import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  // one 404 page for both languages (each language has its own root layout)
  experimental: { globalNotFound: true },
};

export default nextConfig;
