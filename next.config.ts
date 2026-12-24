import type { NextConfig } from "next";

// The old pages were folded into the home page; their links still arrive.
const moved = ["work", "research", "blog", "docs"];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  redirects: async () =>
    moved.map((section) => ({ source: `/${section}/:path*`, destination: "/", permanent: false })),
};

export default nextConfig;
