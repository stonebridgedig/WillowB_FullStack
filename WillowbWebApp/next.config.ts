import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: 'standalone', // 👈 Crucial for optimized container sizes
};

export default nextConfig;
