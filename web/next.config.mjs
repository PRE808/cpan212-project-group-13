/** @type {import('next').NextConfig} */
const apiUrl = process.env.API_URL || "http://localhost:4000";

const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,

  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${apiUrl}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
