import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compiler: {
    define: {
      __IS_CLIENT__: true,
    },
    defineServer: {
      __IS_CLIENT__: false,
    },
  },
};

export default nextConfig;
