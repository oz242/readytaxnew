/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true, // often necessary for some deployments or as a default if they don't use next/image extensively yet
  },
};

export default nextConfig;
