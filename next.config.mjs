/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        source: '/index.html',
        destination: '/',
      },
      {
        source: '/about.html',
        destination: '/about',
      },
      {
        source: '/book.html',
        destination: '/book',
      },
      {
        source: '/work/index.html',
        destination: '/work',
      },
      {
        source: '/work/airvincible.html',
        destination: '/work/airvincible',
      },
      {
        source: '/work/ekta-enterprises.html',
        destination: '/work/ekta-enterprises',
      },
    ];
  },
};

export default nextConfig;
