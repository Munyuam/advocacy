import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com', pathname: '/**' },
      { protocol: 'https', hostname: 'source.unsplash.com', pathname: '/**' },
      { protocol: 'https', hostname: 'images.pexels.com', pathname: '/**' }
    ]
  },
  turbopack: {
    root: "./"
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: '/auth/v1/:path*',
          destination: `${process.env.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/:path*`
        }
      ]
    }
  }
};

export default nextConfig;
