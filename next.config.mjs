// Configuración de Next.js (web de Tarima).
// Las cabeceras de seguridad viajan aquí (antes estaban en vercel.json).
const SUPABASE = "https://zmkxthfvyrgmsgxgejyu.supabase.co";

// Content-Security-Policy: las fuentes van autoalojadas (next/font), así que no
// se permite ningún origen externo de scripts. Solo se conecta a GitHub y a
// Supabase (versión y archivos de descarga). 'unsafe-inline' en script/style es
// lo que Next.js necesita para arrancar en el navegador; cuando se agregue el
// login se puede endurecer con nonce.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self' https://api.github.com ${SUPABASE}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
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
