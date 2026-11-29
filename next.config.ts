import type { NextConfig } from "next";
import { SECTION_PATHS } from "./src/lib/sections";

const nextConfig: NextConfig = {
  // Dev only: lets a phone on the same Wi-Fi load the dev server by this PC's
  // LAN IP. Without it Next blocks the dev connection from any origin other
  // than localhost, and the page renders but never becomes interactive. No
  // effect on production builds. Update it if the router hands the PC a new IP.
  allowedDevOrigins: ["192.168.100.57"],
  // The home's sections have clean URLs of their own (see lib/sections).
  rewrites: async () => SECTION_PATHS.map((source) => ({ source, destination: "/" })),
  experimental: {
    agentUpgrade: "security",
  },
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
