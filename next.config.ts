import type { NextConfig } from "next";

/** Addresses from the previous site that people may still have bookmarked. */
const MOVED: [string, string][] = [
  ["/recipes", "/dishes"],
  ["/download", "/#app"],
  ["/waitlist", "/#app"],
  ["/pricing", "/"],
  ["/help", "/#how"],
  ["/support", "/#how"],
  ["/contact", "/#how"],
  ["/legal", "/privacy"],
];

const nextConfig: NextConfig = {
  redirects: async () => MOVED.map(([source, destination]) => ({ source, destination, permanent: false })),
};

export default nextConfig;
