import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // The Technical Skills page was removed; skills now live on the Home page.
  async redirects() {
    return [{ source: "/skills", destination: "/", permanent: true }];
  },
};

export default nextConfig;
