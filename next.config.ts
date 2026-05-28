import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "20mb",
    },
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
