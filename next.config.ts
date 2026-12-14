import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 정적 호스팅(어디서나 배포 가능) 호환 구성
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  reactStrictMode: true,
};

export default nextConfig;
