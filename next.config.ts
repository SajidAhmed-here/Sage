import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old routes from the previous site, kept alive so shared links still land.
  async redirects() {
    return [
      { source: "/what-we-do", destination: "/courses", permanent: true },
      { source: "/stories", destination: "/who-we-help", permanent: true },
    ];
  },
};

export default nextConfig;
