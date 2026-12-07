
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },

  async rewrites() {
    const backend = (
      process.env.NEXT_PUBLIC_API_URL ||
      'https://globalvista-d7uz.onrender.com'
    ).replace(/\/+$/, '');

    return [
      {
        source: '/auth/:path*',
        destination: `${backend}/auth/:path*`,
      },
      {
        source: '/users/:path*',
        destination: `${backend}/users/:path*`,
      },
      {
        source: '/destinations/:path*',
        destination: `${backend}/destinations/:path*`,
      },
      {
        source: '/packages/:path*',
        destination: `${backend}/packages/:path*`,
      },
      {
        source: '/reviews/:path*',
        destination: `${backend}/reviews/:path*`,
      },
      {
        source: '/travel-plans/:path*',
        destination: `${backend}/travel-plans/:path*`,
      },
      {
        source: '/bookings/:path*',
        destination: `${backend}/bookings/:path*`,
      },
      {
        source: '/payments/:path*',
        destination: `${backend}/payments/:path*`,
      },
      {
        source: '/wishlist/:path*',
        destination: `${backend}/wishlist/:path*`,
      },
      {
        source: '/admin-dashboard/:path*',
        destination: `${backend}/admin-dashboard/:path*`,
      },
      {
        source: '/uploads/:path*',
        destination: `${backend}/uploads/:path*`,
      },
    ];
  },
};

export default nextConfig;
