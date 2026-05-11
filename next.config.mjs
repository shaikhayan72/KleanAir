/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  output: 'export',
  allowedDevOrigins: ["172.20.10.3"],
  images: { unoptimized: true },
};

export default nextConfig;
