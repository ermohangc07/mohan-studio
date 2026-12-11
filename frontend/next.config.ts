import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Tailwind CSS v4: run every .css file through Tailwind's Turbopack loader.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // We write our own code, so don't auto-generate agent instruction files.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
