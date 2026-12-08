import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Site #2 is a dynamic website + CMS → server-rendered with a SQLite database
  serverExternalPackages: ["better-sqlite3"],
};

export default nextConfig;
