import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Sitio estático: se publica la carpeta out/ en cualquier hosting.
  output: "export",
  // Con export no existe el optimizador de imágenes de Next. Las imágenes se
  // preparan ya redimensionadas en public/ (p. ej. *_1600.webp).
  images: { unoptimized: true },
};

export default nextConfig;
