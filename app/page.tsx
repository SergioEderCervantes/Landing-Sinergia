import Hero from "./sections/Hero";
import Header from "./layout/Header";
import Problematica from "./sections/Problematica";
import CasosSistema from "./sections/CasosSistema";
import LoQueCambia from "./sections/LoQueCambia";
import ParaQuien from "./sections/ParaQuien";
import QueIncluye from "./sections/QueIncluye";
import EvaluacionGratuita from "./sections/EvaluacionGratuita";
import ProcessSteps from "./sections/SistemaSinergia";


export default function Home() {
  return (
    <>
      <main className="relative text-foreground">
        <div aria-hidden className="bg-halftone pointer-events-none absolute inset-x-0 top-0 h-[120vh]" />
        
        <Hero />
        <Problematica/>
        <ProcessSteps/>
        <CasosSistema />
        <LoQueCambia />
        <ParaQuien />
        <QueIncluye />
        <EvaluacionGratuita />
      </main>
    </>
  );
}
