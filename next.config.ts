import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Let the dev server answer through VS Code port forwarding (dev tunnels).
  allowedDevOrigins: ["**.devtunnels.ms"],
  cacheComponents: true,
  partialPrefetching: true,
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
