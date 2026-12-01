import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "./layout/Header";
import Footer from "./layout/Footer";
import SmoothScroll from "./components/SmoothScroll";
import SoloFueraDe from "./layout/SoloFueraDe";
import { SITIO } from "./content/sitio";

// Display de marca (titulares, en mayúsculas). Es la letra del pitch deck.
// Solo se carga el peso Bold: es el único que usa la landing (menos KB y un
// archivo menos que precargar).
const apotek = localFont({
  src: [{ path: "./fonts/Apotek-Bold.woff2", weight: "700", style: "normal" }],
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

// SEO y redes. La imagen para compartir sale de app/opengraph-image.png y
// app/twitter-image.png (convención de archivos de Next).
export const metadata: Metadata = {
  metadataBase: new URL(SITIO.url),
  title: {
    default: `${SITIO.nombre} · Agencia de marketing y software`,
    template: `%s · ${SITIO.nombre}`,
  },
  description: SITIO.seoDescripcion,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_MX",
    siteName: SITIO.nombre,
    title: `${SITIO.nombre} · ${SITIO.lema}`,
    description: SITIO.seoDescripcion,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITIO.nombre} · ${SITIO.lema}`,
    description: SITIO.seoDescripcion,
  },
};

export const viewport: Viewport = {
  themeColor: "#022b3a",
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
