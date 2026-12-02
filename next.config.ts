import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
  allowedDevOrigins: [
    "*.run.app",
    "**.run.app",
    "*.google.com",
    "**.google.com",
    "*.googleusercontent.com",
    "**.googleusercontent.com",
  ],
  images: {
    qualities: [75, 88, 90],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
