import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "buyit | WhatsApp Commerce & Catálogos Digitales Inteligentes",
  description:
    "Plataforma SaaS de WhatsApp Commerce y Catálogos Digitales con pagos integrados de Mercado Pago y checkout móvil ultra veloz.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-buyit-purple selection:text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
