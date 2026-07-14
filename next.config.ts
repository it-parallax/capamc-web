import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 打成轻量 Node 镜像交给 Dokploy；将来加服务端功能零迁移。
  output: "standalone",
  // 根路径重定向到默认语言。
  async redirects() {
    return [{ source: "/", destination: "/en", permanent: false }];
  },
};

export default nextConfig;
