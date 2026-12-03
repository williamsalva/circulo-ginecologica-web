import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // En desarrollo cada sitio (principal / clínica) usa su propia carpeta para poder correr ambos a la vez.
  // En producción siempre es ".next", que es lo que espera el hosting.
  distDir: process.env.NODE_ENV === "development" && process.env.NEXT_PUBLIC_SITE === "clinica" ? ".next-clinica" : ".next",
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
