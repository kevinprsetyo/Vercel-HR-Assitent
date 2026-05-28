import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "10mb",
    },
    serverComponentsExternalPackages: ["pdf-parse"],
  },
  serverExternalPackages: [
    "@xenova/transformers",
    "@langchain/community",
    "onnxruntime-node",
    "pdf-parse",
    "sharp",
  ],
};

export default nextConfig;
