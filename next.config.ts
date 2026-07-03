import type { NextConfig } from "next"

// Konfigurasi Next.js 16 (Turbopack aktif secara default)
const nextConfig: NextConfig = {
  images: {
    // Daftar kualitas yang diizinkan (default v16 hanya [75]).
    // 100 dipertahankan karena dipakai pada gambar project.
    qualities: [75, 100],
    // Whitelist domain gambar eksternal
    remotePatterns: [
      {
        // Avatar GitHub (favicon & foto profil)
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
        port: "",
        pathname: "/**",
      },
      {
        // Gambar testimonial dari Framer
        protocol: "https",
        hostname: "framerusercontent.com",
        port: "",
        pathname: "/**",
      },
      {
        // Foto tim dari gacemaslagi.site
        protocol: "https",
        hostname: "gacemaslagi.site",
        port: "",
        pathname: "/**",
      },
      {
        // Logo perusahaan & foto award dari LinkedIn
        protocol: "https",
        hostname: "media.licdn.com",
        port: "",
        pathname: "/dms/image/**",
      },
      {
        // Logo perusahaan LinkedIn (CDN lama)
        protocol: "https",
        hostname: "media-exp1.licdn.com",
        port: "",
        pathname: "/dms/image/C560BAQGGO60lRZpEtpQ/company-logo_100_100/company-logo_100_100/**",
      },
    ],
  },
}

export default nextConfig
