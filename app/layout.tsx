import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Display de marca (titulares, en mayúsculas). Es la letra del pitch deck.
const apotek = localFont({
  src: [
    { path: "./fonts/Apotek-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Apotek-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Apotek-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-apotek",
  display: "swap",
});

// Texto de marca (párrafos, UI). Es la letra de "studio" en el logotipo.
const arboria = localFont({
  src: [
    { path: "./fonts/Arboria-Book.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Arboria-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Arboria-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-arboria",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sinergia Studio · Agencia de marketing y software",
  description: "[PLACEHOLDER: descripción para buscadores, 150–160 caracteres]",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-MX" className={`${apotek.variable} ${arboria.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
