import Hero from "./sections/Hero";
import Problematica from "./sections/Problematica";
import Servicios from "./sections/Servicios";
import Proceso from "./sections/Proceso";
import CasosSistema from "./sections/CasosSistema";
import Diferenciales from "./sections/Diferenciales";
import EvaluacionGratuita from "./sections/EvaluacionGratuita";

// Recorrido: promesa → problema → solución (servicios) → cómo → prueba (casos)
// → por qué nosotros → acción.
export default function Home() {
  return (
    <main className="relative text-foreground">
      <div aria-hidden className="bg-halftone pointer-events-none absolute inset-x-0 top-0 h-[120vh]" />

      <Hero />
      <Problematica />
      <Servicios />
      <Proceso />
      <CasosSistema />
      <Diferenciales />
      <EvaluacionGratuita />
    </main>
  );
}
