import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable all hosts for Replit proxy support
  experimental: {
    serverActions: {
      allowedOrigins: ["*"]
    }
  },
  // Allow dev origins for Replit environment
  allowedDevOrigins: ["*"],
  // Allow cross-origin requests from Replit domains
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Access-Control-Allow-Origin',
            value: '*',
          },
          {
            key: 'Access-Control-Allow-Methods',
            value: 'GET, POST, PUT, DELETE, OPTIONS',
          },
          {
            key: 'Access-Control-Allow-Headers',
            value: 'Content-Type, Authorization',
          },
        ],
      },
    ]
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
