// Tarjeta de caso de éxito (M5). Conserva la idea del bento original
// (situación → imagen → impacto → estrategia), con la familia de tarjetas nueva.
// Móvil primero: todo apilado en orden de lectura; las cifras grandes en dos
// columnas. En lg es un bento de 12 columnas y la imagen alterna de lado.

import Image from "next/image";
import type { Exito } from "../model/EXITO";
import { Card, Pill } from "./ui";
import Parallax from "./Parallax";

/** oscuro: el caso va con tarjetas oscuras (cifras en blanco). */
type Props = { caso: Exito; index: number; oscuro?: boolean };

function Etiqueta({ children, tono = "subtle" }: { children: React.ReactNode; tono?: "subtle" | "pink" | "teal" }) {
  const color = tono === "pink" ? "text-pink-texto" : tono === "teal" ? "text-teal" : "text-subtle";
  return <h4 className={`text-xs font-bold uppercase tracking-[0.18em] ${color}`}>{children}</h4>;
}

export default function CaseStudyCard({ caso, index, oscuro = false }: Props) {
  const invertido = index % 2 === 1;
  const n = String(index + 1).padStart(2, "0");

  // Clases estáticas por lado (Tailwind necesita las cadenas completas)
  const lado = invertido
    ? {
        intro: "lg:col-start-8 lg:col-span-5 lg:row-start-1",
        imagen: "lg:col-start-1 lg:col-span-7 lg:row-start-1 lg:row-span-2",
        metricas: "lg:col-start-8 lg:col-span-5 lg:row-start-2",
      }
    : {
        intro: "lg:col-start-1 lg:col-span-5 lg:row-start-1",
        imagen: "lg:col-start-6 lg:col-span-7 lg:row-start-1 lg:row-span-2",
        metricas: "lg:col-start-1 lg:col-span-5 lg:row-start-2",
      };

  return (
    <article aria-labelledby={`caso-${caso.slug}`} className="grid gap-3 sm:gap-4 lg:grid-cols-12">
      {/* 1 · Quién es y de dónde partió */}
      <Card interactive className={lado.intro}>
        <Pill variant="outline">
          Caso {n} · {caso.categoria}
        </Pill>
        <h3 id={`caso-${caso.slug}`} className="mt-4 font-display text-3xl font-bold uppercase leading-none sm:text-4xl">
          {caso.name}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-lavender-web/85">{caso.shortDesc}</p>
        <div className="mt-5 border-t border-line pt-5">
          <Etiqueta>Situación inicial</Etiqueta>
          <p className="mt-2 text-sm leading-relaxed text-muted">{caso.before}</p>
        </div>
      </Card>

      {/* 2 · Imagen */}
      <Card padding="none" className={`relative aspect-[4/3] overflow-hidden sm:aspect-[16/10] lg:aspect-auto lg:min-h-[26rem] ${lado.imagen}`}>
        {/* Parallax: la imagen es 20% más alta que el marco y se desplaza dentro */}
        <Parallax desde={-8} hasta={8} className="absolute inset-x-0 -inset-y-[10%]">
          <Image
            // El inicio solo muestra casos reales, que siempre llevan imagen.
            src={caso.imagen?.src ?? "/logos/isotipo.svg"}
            alt={`Trabajo de Sinergia para ${caso.name}`}
            fill
            sizes="(min-width: 1024px) 58vw, (min-width: 640px) 90vw, 100vw"
            className="object-cover"
            style={{ objectPosition: caso.imagen?.posicion ?? "50% 50%" }}
          />
        </Parallax>
        <div aria-hidden className="absolute inset-0 bg-linear-to-t from-gunmetal/50 via-transparent to-transparent" />
      </Card>

      {/* 3 · Cifras grandes */}
      <div className={`grid grid-cols-2 gap-3 sm:gap-4 ${lado.metricas}`}>
        {caso.metricas.map((m) => (
          <Card key={m.valor} variant="highlight" padding="sm" interactive className="flex flex-col items-center justify-center text-center">
            <p className={`font-display text-[2.5rem] font-bold uppercase leading-none sm:text-5xl ${oscuro ? "text-white" : "text-teal"}`}>{m.valor}</p>
            <p className={`mt-3 text-sm leading-snug ${oscuro ? "text-white" : "text-lavender-web/80"}`}>{m.etiqueta}</p>
          </Card>
        ))}
      </div>

      {/* 4 · Qué hicimos. En móvil se omite: la tarjeta ya es larga y las
          cifras y los logros cuentan lo importante. */}
      <Card interactive className="hidden md:block lg:col-span-6 lg:row-start-3">
        <Etiqueta tono="pink">La estrategia Sinergia</Etiqueta>
        <ul className="mt-4 space-y-2.5">
          {caso.services.map((s) => (
            <li key={s} className="flex items-start gap-3 text-base leading-snug">
              <span aria-hidden className="mt-1.5 size-2 shrink-0 rounded-[3px] bg-shock-pink" />
              {s}
            </li>
          ))}
        </ul>
      </Card>

      {/* 5 · Logros */}
      <Card interactive className="lg:col-span-6 lg:row-start-3">
        <Etiqueta tono="teal">Logros clave</Etiqueta>
        <ul className="mt-4 space-y-4">
          {caso.logros.map((l) => (
            <li key={l.titulo}>
              <p className="font-bold">{l.titulo}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{l.texto}</p>
            </li>
          ))}
        </ul>
      </Card>

      {/* 6 · Testimonio (solo si el cliente lo aprobó) */}
      {caso.testimonio?.aprobado && (
        <Card variant="light" className="lg:col-span-12">
          <blockquote>
            <p className="font-display text-2xl font-bold uppercase leading-tight sm:text-3xl">“{caso.testimonio.texto}”</p>
            <footer className="mt-4 text-sm font-bold text-gunmetal/70">{caso.testimonio.autor}</footer>
          </blockquote>
        </Card>
      )}
    </article>
  );
}
