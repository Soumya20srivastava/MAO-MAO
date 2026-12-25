import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { remotePatterns: [] },
  outputFileTracingRoot: process.cwd(),
  distDir: "maomao-build",
};

export default nextConfig;
