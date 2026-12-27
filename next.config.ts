import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the existing trailing-slash URL shape (/contact/, /services/…)
  trailingSlash: true,
};

export default nextConfig;
