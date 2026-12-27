/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  sassOptions: {
    // Bulma 0.9 uses older Sass syntax
    quietDeps: true,
    silenceDeprecations: ["import"],
  },
};

module.exports = nextConfig;
