/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@juice/shared', '@juice/store', '@juice/db'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      }
    ],
  },
  experimental: {
    cpus: 1,
  },
};

export default nextConfig;
