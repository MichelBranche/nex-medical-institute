import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  outputFileTracingRoot: process.cwd(),
  async redirects() {
    return [{ source: "/clinica", destination: "/la-clinica", permanent: true }];
  },
};
export default nextConfig;
