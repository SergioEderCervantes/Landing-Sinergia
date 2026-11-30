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
    // suppressHydrationWarning: el script de abajo agrega la clase "js" antes de pintar.
    <html lang="es-MX" className={`${apotek.variable} ${arboria.variable}`} suppressHydrationWarning>
      <head>
        {/* Marca que hay JavaScript: solo entonces se ocultan los elementos que
            se revelan al hacer scroll (sin JS, todo se ve normal). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        {/* Accesibilidad: primer elemento al tabular */}
        <a
          href="#contenido"
          className="sr-only rounded-ui bg-lavender-web px-4 py-3 font-bold text-gunmetal focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-3"
        >
          Saltar al contenido
        </a>
        <SmoothScroll />
        {/* En /contacto solo se muestra el formulario: sin header ni footer */}
        <SoloFueraDe rutas={["/contacto"]}>
          <Header />
        </SoloFueraDe>
        <div id="contenido" tabIndex={-1} className="flex flex-1 flex-col outline-none">
          {children}
        </div>
        <SoloFueraDe rutas={["/contacto"]}>
          <Footer />
        </SoloFueraDe>
      </body>
    </html>
  );
}
