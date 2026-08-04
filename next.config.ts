import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/v1/auth/:path*',
        destination: 'http://localhost:3001/api/v1/auth/:path*',
      },
      {
        source: '/api/v1/users/:path*',
        destination: 'http://localhost:3002/api/v1/users/:path*',
      },
      {
        source: '/api/v1/restaurants/:path*',
        destination: 'http://localhost:3003/api/v1/restaurants/:path*',
      },
      {
        source: '/api/v1/orders/:path*',
        destination: 'http://localhost:3004/api/v1/orders/:path*',
      },
      {
        source: '/api/v1/deliveries/:path*',
        destination: 'http://localhost:3005/api/v1/deliveries/:path*',
      },
      {
        source: '/api/v1/ai/:path*',
        destination: 'http://localhost:3006/api/v1/ai/:path*',
      },
    ]
  },
};

export default nextConfig;
