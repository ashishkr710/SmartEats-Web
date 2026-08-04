import type { NextConfig } from "next";

const AUTH_API = process.env.NEXT_PUBLIC_AUTH_API || 'http://localhost:3001';
const USER_API = process.env.NEXT_PUBLIC_USER_API || 'http://localhost:3002';
const RESTAURANT_API = process.env.NEXT_PUBLIC_RESTAURANT_API || 'http://localhost:3003';
const ORDER_API = process.env.NEXT_PUBLIC_ORDER_API || 'http://localhost:3004';
const DELIVERY_API = process.env.NEXT_PUBLIC_DELIVERY_API || 'http://localhost:3005';
const AI_API = process.env.NEXT_PUBLIC_AI_API || 'http://localhost:3006';

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/v1/auth/:path*',
        destination: `${AUTH_API}/api/v1/auth/:path*`,
      },
      {
        source: '/api/v1/users/:path*',
        destination: `${USER_API}/api/v1/users/:path*`,
      },
      {
        source: '/api/v1/restaurants/:path*',
        destination: `${RESTAURANT_API}/api/v1/restaurants/:path*`,
      },
      {
        source: '/api/v1/orders/:path*',
        destination: `${ORDER_API}/api/v1/orders/:path*`,
      },
      {
        source: '/api/v1/deliveries/:path*',
        destination: `${DELIVERY_API}/api/v1/deliveries/:path*`,
      },
      {
        source: '/api/v1/ai/:path*',
        destination: `${AI_API}/api/v1/ai/:path*`,
      },
    ]
  },
};

export default nextConfig;
