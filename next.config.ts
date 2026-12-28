import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the existing trailing-slash URL shape (/contact/, /services/…)
  trailingSlash: true,
  async redirects() {
    return [{
      source: "/:path*",
      has: [{ type: "host", value: "www\\.7aether\\.com" }],
      destination: "https://7aether.com/:path*",
      permanent: true,
    }];
  },
};

export default nextConfig;
