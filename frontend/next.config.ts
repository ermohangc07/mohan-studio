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
  images: {
    // Photos uploaded through the admin panel live in Vercel Blob.
    remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }],
  },
  // We write our own code, so don't auto-generate agent instruction files.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
