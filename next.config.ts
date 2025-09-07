import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable all hosts for Replit proxy support
  experimental: {
    serverActions: {
      allowedOrigins: ["*"]
    }
  },
  // Configure for development in Replit
  async rewrites() {
    return []
  },
  // Allow external images and resources
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
