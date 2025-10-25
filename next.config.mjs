/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // <-- replaces `next export` command
  images: {
    unoptimized: true, // ensures static export works fine
    domains: ['res.cloudinary.com'],
  },
  eslint: {
    ignoreDuringBuilds: true, // skip ESLint errors during deploy
  },
};

export default nextConfig;
