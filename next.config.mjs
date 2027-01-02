/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    // All current Image sources are local. Do not allow arbitrary remote hosts.
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // The work index and case studies are retired. Honour existing links.
    return [
      { source: "/analytics", destination: "https://hey-cella-portfolio-ribbon.cella-bava.chatgpt.site/analytics", permanent: false },
      { source: "/portfolio", destination: "/", permanent: true },
      { source: "/projects/:path*", destination: "/", permanent: true },
    ]
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/partner-kit/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive, nosnippet, noimageindex" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
    ]
  },
}

export default nextConfig
