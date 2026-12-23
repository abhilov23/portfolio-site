import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  ...(process.env.DOCKER_BUILD === '1' ? { output: 'standalone' as const } : {}),
  images: {
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
