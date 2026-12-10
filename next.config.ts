import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Old URLs from the first version of the site, before albums got their own worlds.
  async redirects() {
    return [
      { source: '/music/:album', destination: '/:album', permanent: true },
      { source: '/lyrics/:album/:track', destination: '/:album/lyrics/:track', permanent: true },
      { source: '/:page(music|lyrics|gallery|about)', destination: '/', permanent: false },
    ];
  },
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
