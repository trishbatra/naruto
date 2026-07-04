import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // a stray lockfile in the home dir confuses root detection — pin it here
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
