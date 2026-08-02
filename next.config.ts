import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  // O emblema é um render de 1254x1254. Servir os formatos modernos evita
  // entregar os 2,1 MB do PNG original ao navegador.
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
