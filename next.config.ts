import type { NextConfig } from "next";

// Fully static export: deploys to Vercel or Cloudflare Pages with no server runtime.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
