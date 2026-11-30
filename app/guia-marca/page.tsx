// Guía de marca interna (M0). Sirve para revisar tokens y piezas de marca
// mientras se rediseña la landing. No se indexa; se puede borrar antes de lanzar.

import type { Metadata } from "next";
import { Fragmento, Isotipo, MarcoMuesca } from "../components/brand";
import { Button, Card, IconBadge, Pill, SectionHeader, StepNumber } from "../components/ui";
import { LuChartNoAxesColumnIncreasing, LuGlobe, LuMegaphone, LuPenTool } from "react-icons/lu";

export const metadata: Metadata = {
  title: "Guía de marca · Sinergia",
  robots: { index: false, follow: false },
};

const colores = [
  { nombre: "Gunmetal", token: "gunmetal", hex: "#022B3A", clase: "bg-gunmetal border border-line-strong" },
  { nombre: "Lavender", token: "lavender-web", hex: "#E1E5F2", clase: "bg-lavender-web" },
  { nombre: "Teal", token: "teal", hex: "#47BFD7", clase: "bg-teal" },
  { nombre: "Shock pink", token: "shock-pink", hex: "#FC2BB6", clase: "bg-shock-pink" },
  { nombre: "Deep", token: "deep", hex: "#1F4250", clase: "bg-deep" },
  { nombre: "Surface", token: "surface", hex: "#063848", clase: "bg-surface" },
  { nombre: "Muted (texto)", token: "muted", hex: "#9EADBB", clase: "bg-muted" },
  { nombre: "Subtle (texto)", token: "subtle", hex: "#7D919F", clase: "bg-subtle" },
];

function Titulo({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-4 font-display text-sm font-bold uppercase tracking-[0.2em] text-shock-pink">
      {children}
    </h2>
  );
}

export default function GuiaMarca() {
  return (
    <main className="relative pt-24 pb-10 md:pt-28 md:pb-16">
      <div aria-hidden className="bg-halftone pointer-events-none absolute inset-x-0 top-0 h-[70vh]" />

      <div className="container-brand relative space-y-14">
        <header className="space-y-3">
          <p className="font-display text-lg font-bold uppercase text-teal md:text-2xl">
            De invisible a inolvidable
          </p>
          <h1 className="font-display text-5xl font-bold uppercase leading-[0.9] sm:text-7xl md:text-8xl">
            Guía de marca
          </h1>
          <p className="max-w-xl text-base text-muted md:text-lg">
            Tokens y piezas base del rediseño. Todo lo que se construya en la landing sale de aquí.
          </p>
        </header>

        <section>
          <Titulo>Color</Titulo>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {colores.map((c) => (
              <li key={c.token} className="rounded-[var(--radius-card)] bg-surface p-3 shadow-[var(--shadow-card)]">
                <div className={`mb-3 h-16 rounded-[var(--radius-ui)] ${c.clase}`} />
                <p className="text-sm font-medium">{c.nombre}</p>
                <p className="text-xs text-subtle">
                  {c.hex} · <code>{c.token}</code>
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <Titulo>Tipografía</Titulo>
          <div className="space-y-4">
            <p className="font-display text-4xl font-bold uppercase leading-none md:text-6xl">
              Apotek Bold <span className="text-teal">display</span>
            </p>
            <p className="font-display text-2xl font-medium uppercase md:text-3xl">Apotek Medium · titulares secundarios</p>
            <p className="max-w-2xl text-lg leading-relaxed">
              Arboria Book para textos largos: combinamos <strong className="font-bold text-teal">creatividad, estrategia y análisis de datos</strong> para
              hacer que tu marca conecte, crezca y venda.
            </p>
            <p className="text-base text-muted">Arboria en texto secundario (muted).</p>
            <p className="text-sm text-subtle">Arboria en etiquetas y notas (subtle).</p>
          </div>
        </section>

        <section>
          <Titulo>Isotipo y fragmentos</Titulo>
          <div className="flex flex-wrap items-center gap-6">
            <Isotipo className="size-20 text-lavender-web" title="Sinergia" />
            <Isotipo className="size-20" color="var(--teal)" colorBloque="var(--shock-pink)" />
            <Fragmento className="h-20 text-shock-pink" giro={90} />
            <Fragmento className="h-20 text-teal" giro={270} reflejo />
            <Fragmento className="h-20 text-lavender-web" giro={180} />
          </div>
        </section>

        <section>
          <Titulo>Marco con muescas</Titulo>
          <div className="grid gap-6 md:grid-cols-2">
            <MarcoMuesca className="p-8 md:p-10">
              <p className="font-display text-3xl font-bold uppercase leading-none md:text-4xl">
                Ayudamos a marcas <span className="text-teal">a crecer</span>
              </p>
              <p className="mt-3 text-muted">Variante de marca: degradado teal → rosa.</p>
            </MarcoMuesca>
            <MarcoMuesca variante="pink" className="p-8 md:p-10">
              <p className="font-display text-3xl font-bold uppercase leading-none md:text-4xl">
                Somos <span className="text-teal">Sinergia</span>
              </p>
              <p className="mt-3 text-muted">Variante rosa, como las diapositivas interiores del pitch.</p>
            </MarcoMuesca>
          </div>
        </section>

        <section>
          <Titulo>Botones</Titulo>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Button href="/contacto" arrow>Evalúa mi negocio</Button>
            <Button variant="secondary">Ver casos</Button>
            <Button variant="light">Agencia creativa</Button>
            <Button variant="link" fullWidth={false}>Enlace terciario</Button>
          </div>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button size="sm" fullWidth={false}>Pequeño</Button>
            <Button size="lg" arrow>Grande</Button>
            <Button disabled>Deshabilitado</Button>
          </div>
        </section>

        <section>
          <Titulo>Pills</Titulo>
          <div className="flex flex-wrap gap-2">
            <Pill variant="pink" size="md">Estrategia que convierte</Pill>
            <Pill variant="teal" size="md">Creatividad fresca</Pill>
            <Pill variant="lavender" size="md" hueso>Forma hueso</Pill>
            <Pill variant="outline">Eyebrow</Pill>
          </div>
        </section>

        <section>
          <Titulo>Encabezado de sección</Titulo>
          <Card variant="outline" padding="lg">
            <SectionHeader
              eyebrow="Lo hacemos por ti"
              title={<>No necesitas otra agencia, <em>necesitas resultados</em></>}
              description="[PLACEHOLDER: bajada de 1–2 líneas que explica la sección]"
            />
          </Card>
        </section>

        <section>
          <Titulo>Tarjetas</Titulo>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { v: "surface" as const, icon: <LuMegaphone />, t: "Marketing digital", d: "Tarjeta estándar (surface)." },
              { v: "highlight" as const, icon: <LuChartNoAxesColumnIncreasing />, t: "Estrategia y datos", d: "Resultados y cifras (highlight)." },
              { v: "outline" as const, icon: <LuPenTool />, t: "Branding y diseño", d: "Contenido secundario (outline)." },
              { v: "light" as const, icon: <LuGlobe />, t: "Web y automatización", d: "Tarjeta clara del pitch (light)." },
            ].map((c) => (
              <Card key={c.v} variant={c.v} interactive>
                <IconBadge variant={c.v === "light" ? "light" : "dark"}>{c.icon}</IconBadge>
                <h3 className="mt-5 font-display text-2xl font-bold uppercase leading-none">{c.t}</h3>
                <p className={c.v === "light" ? "mt-2 text-gunmetal/75" : "mt-2 text-muted"}>{c.d}</p>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <Titulo>Pasos e íconos</Titulo>
          <ol className="grid gap-5 sm:grid-cols-2">
            {["Escuchamos tu historia", "Diseñamos la estrategia", "Creamos y ejecutamos", "Analizamos y optimizamos"].map((p, i) => (
              <li key={p} className="flex items-center gap-4">
                <StepNumber n={i + 1} />
                <span className="font-display text-2xl font-bold uppercase leading-none">{p}</span>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-wrap gap-3">
            <IconBadge variant="light" size="lg"><LuMegaphone /></IconBadge>
            <IconBadge variant="dark" size="lg"><LuGlobe /></IconBadge>
            <IconBadge variant="pink" size="lg"><LuPenTool /></IconBadge>
            <IconBadge variant="dark" size="sm"><LuChartNoAxesColumnIncreasing /></IconBadge>
          </div>
        </section>

        <section>
          <Titulo>Utilidades</Titulo>
          <div className="space-y-4">
            <div className="bg-brand-line h-0.5 w-full rounded-full" />
            <p className="font-display text-4xl font-bold uppercase md:text-5xl">
              Imposible de <span className="text-brand-gradient">ignorar</span>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
