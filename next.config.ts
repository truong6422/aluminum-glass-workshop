import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cho phép HMR websocket khi truy cập dev server qua Cloudflare Tunnel
  allowedDevOrigins: ["nhomkinh.truonglb.cloud"],
};

export default nextConfig;
