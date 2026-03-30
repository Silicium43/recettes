/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/recettes',
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
