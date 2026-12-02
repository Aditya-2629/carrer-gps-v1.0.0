/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ['192.168.1.38', 'localhost'],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
