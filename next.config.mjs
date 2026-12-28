// Configuración de Next.js (web de Tarima).
// Las cabeceras de seguridad viajan aquí (antes estaban en vercel.json).
// Cabeceras de seguridad estáticas. El Content-Security-Policy (con nonce) lo
// pone middleware.ts, porque cambia en cada visita y aquí solo caben valores fijos.
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        ],
      },
    ];
  },
};

export default nextConfig;
