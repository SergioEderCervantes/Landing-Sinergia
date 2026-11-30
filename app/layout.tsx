import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "./layout/Header";
import Footer from "./layout/Footer";
import SmoothScroll from "./components/SmoothScroll";
import SoloFueraDe from "./layout/SoloFueraDe";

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
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        <SmoothScroll />
        {/* En /contacto solo se muestra el formulario: sin header ni footer */}
        <SoloFueraDe rutas={["/contacto"]}>
          <Header />
        </SoloFueraDe>
        <div className="flex flex-1 flex-col">{children}</div>
        <SoloFueraDe rutas={["/contacto"]}>
          <Footer />
        </SoloFueraDe>
      </body>
    </html>
  );
}
