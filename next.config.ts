import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/login",
        destination: "/admin",
        permanent: false,
      },
      {
        source: "/Login",
        destination: "/admin",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
