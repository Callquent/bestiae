const basePath = process.env.BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath,
  output: process.env.STANDALONE ? "standalone" : undefined,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  experimental: { serverActions: { bodySizeLimit: "10mb" } },
};

export default nextConfig;
