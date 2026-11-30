// /contacto: flujo "Evalúa mi negocio" (M7). Solo el formulario: sin header,
// footer ni decoraciones (ver SoloFueraDe en app/layout.tsx). Para salir, el
// primer paso tiene "Regresar".

import type { Metadata } from "next";
import ContactForm from "../components/ContactForm";

export const metadata: Metadata = {
  title: "Evalúa mi negocio",
  alternates: { canonical: "/contacto" },
  description: "Cuéntanos de tu marca en unos pasos y recibe una evaluación sin costo ni compromiso.",
};

export default function Contacto() {
  return (
    <main className="flex flex-1 flex-col pt-[max(2rem,env(safe-area-inset-top))] pb-[max(2rem,env(safe-area-inset-bottom))]">
      <div className="container-brand flex flex-1 flex-col items-center justify-center py-6 md:py-12">
        <div className="w-full max-w-2xl">
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
