import type { Metadata, Viewport } from "next";
// Fuentes autoalojadas (no dependen de Google: viajan con la web).
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/hanken-grotesk/400.css";
import "@fontsource/hanken-grotesk/500.css";
import "@fontsource/hanken-grotesk/600.css";
import "@fontsource/hanken-grotesk/700.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://tarima.app"),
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

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
};

// Evita el parpadeo de tema: aplica el guardado antes de pintar.
const temaScript = `
(function(){try{
  var t=localStorage.getItem('tarima-tema');
  if(!t){t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}
  document.documentElement.setAttribute('data-theme',t);
}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: temaScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
