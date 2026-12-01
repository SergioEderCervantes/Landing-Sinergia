// Página 404 de marca (con export se genera como 404.html).

import type { Metadata } from "next";
import { Isotipo } from "./components/brand";
import { Button } from "./components/ui";
import { SITIO } from "./content/sitio";

export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: { index: false },
};

export default function NoEncontrada() {
  return (
    <main className="container-brand flex flex-1 flex-col items-center justify-center py-32 text-center">
      <Isotipo className="w-24 text-lavender-web" colorBloque="var(--teal)" />
      <p className="mt-8 font-display text-lg font-bold uppercase text-teal">Error 404</p>
      <h1 className="mt-2 font-display text-5xl font-bold uppercase leading-[0.9] md:text-7xl">
        Esta página se volvió <span className="text-teal">invisible</span>
      </h1>
      <p className="mt-5 max-w-md text-lg text-muted">
        El enlace no existe o cambió de lugar. Volvamos a lo que sí es inolvidable.
      </p>
      <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <Button href="/" size="lg" arrow>
          Ir al inicio
        </Button>
        <Button href={SITIO.cta.href} variant="secondary" size="lg">
          {SITIO.cta.label}
        </Button>
      </div>
    </main>
  );
}
