/** @type {import('next').NextConfig} */
const path = require('path');

const nextConfig = {
  webpack: (config, { isServer }) => {
    config.resolve.alias['@'] = path.resolve(__dirname, 'src');
    return config;
  },
  // Opcional: transpilePackages si usas librerías externas
  transpilePackages: [],
};

module.exports = nextConfig;
