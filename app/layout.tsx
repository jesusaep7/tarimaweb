import type { Metadata, Viewport } from "next";
// Fuentes autoalojadas (no dependen de Google: viajan con la web).
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";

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
