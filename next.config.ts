import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  // Optimize for faster initial page loads
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
