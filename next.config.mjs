/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    const backendUrl = process.env.BACKEND_URL || "https://hosthive-backend-9uze.onrender.com";
    return [{ source: "/api/:path*", destination: `${backendUrl}/api/:path*` }];
  },
  experimental: {
    caseSensitiveRoutes: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Old gallery page now lives in the portfolio.
  // Capitalised redirects (/Portfolio, /Contact) were removed: Vercel matches
  // redirect paths without regard to case, which caused a redirect loop.
  async redirects() {
    return [
      { source: "/projects", destination: "/portfolio", permanent: false },
      { source: "/gallery", destination: "/portfolio", permanent: true },
    ];
  },
};

export default nextConfig;
