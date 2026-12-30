import type { Metadata, Viewport } from "next";
// Fuentes autoalojadas (no dependen de Google: viajan con la web).
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/roboto/index.css"; // la letra de la app, solo dentro de los equipos
import "./globals.css";

// El CSP con nonce (middleware.ts) necesita que las páginas se rendericen en cada
// visita, para firmar los scripts con el nonce del momento. Esto las vuelve
// dinámicas (SSR); es un sitio pequeño, así que el costo es mínimo.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL("https://tarimaweb.vercel.app"),
  title: "Tarima · Multitracks en vivo para Android y Windows",
  description:
    "Reproduce tus multitracks en el escenario: mezclador por pista, tono, pad de ambiente, onda con secciones, setlists y tus equipos sincronizados. Funciona sin internet.",
  icons: { icon: "/img/favicon.png", apple: "/img/apple-touch-icon.png" },
  openGraph: {
    title: "Tarima · Multitracks en vivo",
    description: "Tus multitracks listos para la tarima, en Android y Windows. 7 días gratis.",
    images: ["/img/tarima-simbolo.png"],
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
