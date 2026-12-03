/** @type {import('next').NextConfig} */
const nextConfig = {
  // Set NEXT_PUBLIC_BASE_PATH=/alumni to serve the portal under hpuniv.ac.in/alumni
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
};
export default nextConfig;
