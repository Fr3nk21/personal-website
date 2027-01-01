import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ['motion'],
  },
  // Addresses from the old WordPress site that still get visits.
  async redirects() {
    return [
      { source: '/about', destination: '/#about', permanent: true },
      { source: '/production/:path*', destination: '/', permanent: true },
      {
        source: '/:page(unfocus|evergreen-gardenscapes|takaynar|takaynar-3|ga-roadlines|gaia-oceania|palazzo-prestigio|feed)',
        destination: '/',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
