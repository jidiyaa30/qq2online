import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: false,
  reactCompiler: true,
  async redirects() {
    return [
      { source: "/qq2game", destination: "/qq2-game", permanent: true },
      { source: "/qq2online", destination: "/qq2-gaming", permanent: true },
      { source: "/qq2apk", destination: "/qq2-apk", permanent: true },
      { source: "/qq2gameapk", destination: "/qq2-game-apk", permanent: true },
      { source: "/qq2gameapkdownload", destination: "/qq2-game-apk-download", permanent: true },
      { source: "/qq2apkdownload", destination: "/qq2-apk-download", permanent: true },
    ];
  },
};

export default nextConfig;
