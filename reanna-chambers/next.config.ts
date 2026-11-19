import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the project root so stray lockfiles in parent folders (e.g. ~/package-lock.json)
  // don't make Turbopack treat the home directory as the workspace root.
  turbopack: {
    root: __dirname,
  },
  outputFileTracingRoot: __dirname,
};

export default nextConfig;
