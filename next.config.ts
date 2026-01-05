import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Disabled because it conflicts with dynamic auth pages
  // Can be re-enabled when Next.js supports it with force-dynamic
  // cacheComponents: false,
  reactStrictMode: false,
};

export default nextConfig;
