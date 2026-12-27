import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  // Without these two, `next dev` adds a file of its own to the project.
  agentRules: false,
  experimental: { agentUpgrade: false },
  // The screenshots are full of small text, so they get a higher quality than the default 75.
  images: { qualities: [75, 88] },
};

export default config;
