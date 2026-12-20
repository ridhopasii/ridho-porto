import createNextIntlPlugin from "next-intl/plugin";

// Path eksplisit: default plugin mencari ./src/i18n/request.ts, padahal
// config ada di ./i18n/request.ts — tanpa ini prerender gagal dengan
// "Couldn't find next-intl config file".
const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Foto profil asli disajikan dari route handler teks (app/api/avatar)
  // karena sinkronisasi GitHub hanya mendukung file UTF-8; beforeFiles
  // memastikan rewrite ini mendahului public/profile.webp lama.
  async rewrites() {
    return {
      beforeFiles: [{ source: "/profile.webp", destination: "/api/avatar" }],
      afterFiles: [],
      fallback: [],
    };
  },
  experimental: {
    optimizePackageImports: ["react-icons", "framer-motion", "chart.js", "react-chartjs-2"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "github.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        // Supabase storage — lock down to your specific project
        protocol: "https",
        hostname: "uuybelgxovlgozgizith.supabase.co",
      },
      {
        // Allow other supabase subdomains for flexibility
        protocol: "https",
        hostname: "*.supabase.co",
      },
      {
        // Various logo/image sources used in career & org cards
        protocol: "https",
        hostname: "logo.clearbit.com",
      },
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
      },
      {
        protocol: "https",
        hostname: "encrypted-tbn0.gstatic.com",
      },
      {
        protocol: "https",
        hostname: "example.com",
      },
    ],
  },
};

export default withNextIntl(nextConfig);
