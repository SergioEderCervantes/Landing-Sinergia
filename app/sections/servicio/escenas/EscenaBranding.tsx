// Escena del hero de Branding: un tablero de marca como en un archivo de
// diseño. El isotipo sobre su retícula de construcción (con caja de selección),
// la tipografía, la paleta en forma de "hueso" y una tarjeta de presentación.
// Decorativa (aria-hidden), en HTML/CSS, posiciones en % para escalar.

import Image from "next/image";
import { LuMousePointer2 } from "react-icons/lu";
import { Isotipo } from "../../../components/brand";

const r = (ms: number) => ({ animationDelay: `${ms}ms` });

const PALETA = [
  { hex: "#022B3A", fondo: "#022b3a", texto: "#e1e5f2" },
  { hex: "#47BFD7", fondo: "#47bfd7", texto: "#022b3a" },
  { hex: "#FC2BB6", fondo: "#fc2bb6", texto: "#ffffff" },
  { hex: "#E1E5F2", fondo: "#e1e5f2", texto: "#022b3a" },
];

export default function EscenaBranding() {
  return (
    <div aria-hidden className="relative mx-auto aspect-[10/9] w-full max-w-[34rem] select-none">
      {/* Lienzo: isotipo sobre su retícula */}
      <div
        className="absolute top-0 left-0 h-[64%] w-[60%] animate-entrada overflow-hidden rounded-2xl bg-white shadow-[0_40px_80px_-30px_rgb(0_15_22/0.9)]"
        style={r(150)}
      >
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
          {[20, 40, 60, 80].map((v) => (
            <g key={v} stroke="#47bfd7" strokeOpacity="0.35" strokeWidth="0.4">
              <line x1={v} y1="0" x2={v} y2="100" />
              <line x1="0" y1={v} x2="100" y2={v} />
            </g>
          ))}
        </svg>
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full">
          <circle cx="50" cy="50" r="34" fill="none" stroke="#fc2bb6" strokeOpacity="0.4" strokeWidth="0.5" strokeDasharray="2 2" />
          <circle cx="50" cy="50" r="22" fill="none" stroke="#47bfd7" strokeOpacity="0.5" strokeWidth="0.5" />
        </svg>
        {/* Isotipo con caja de selección, como en el editor */}
        <div className="absolute top-1/2 left-1/2 w-[48%] -translate-x-1/2 -translate-y-1/2">
          <Isotipo
            color="#022b3a"
            colorBloque="#47bfd7"
            className="w-full [&_.iso-bloque]:origin-center [&_.iso-bloque]:animate-iso-bloque [&_.iso-bloque]:[transform-box:fill-box] [&_.iso-pieza]:origin-center [&_.iso-pieza]:animate-iso-pieza [&_.iso-pieza]:[transform-box:fill-box]"
          />
          <span className="absolute -inset-[8%] animate-entrada border border-[#fc2bb6]" style={r(1300)}>
            {["-top-1 -left-1", "-top-1 -right-1", "-bottom-1 -left-1", "-bottom-1 -right-1"].map((p) => (
              <span key={p} className={`absolute size-2 border border-[#fc2bb6] bg-white ${p}`} />
            ))}
            <span className="absolute -top-5 left-0 rounded-sm bg-[#fc2bb6] px-1.5 py-0.5 text-[9px] font-bold text-white">
              Isotipo
            </span>
            <LuMousePointer2 className="absolute -right-5 -bottom-6 size-5 fill-[#022b3a] text-white" />
          </span>
        </div>
        <span className="absolute bottom-2.5 left-3 text-[9px] font-bold tracking-[0.14em] text-[#4a6170] uppercase">
          Construcción · 8 × 8
        </span>
      </div>

      {/* Tipografía */}
      <div
        className="absolute top-[4%] right-0 flex h-[40%] w-[36%] animate-entrada flex-col justify-between rounded-2xl bg-[#fc2bb6] p-3 text-white shadow-[0_24px_50px_-20px_rgb(0_15_22/0.8)]"
        style={r(400)}
      >
        <span className="text-[9px] font-bold tracking-[0.14em] uppercase opacity-90">Tipografía</span>
        <span className="font-display text-[clamp(3rem,9vw,4.75rem)] leading-[0.8] font-bold">Aa</span>
        <span className="text-[10px] font-bold">Apotek · Arboria</span>
      </div>

      {/* Paleta (forma hueso del brandboard) */}
      <div className="absolute top-[48%] right-0 w-[36%] space-y-1.5">
        {PALETA.map((c, i) => (
          <span
            key={c.hex}
            className="pill-hueso flex animate-entrada items-center justify-between rounded-lg px-3 py-1.5 text-[10px] font-bold"
            style={{ background: c.fondo, color: c.texto, animationDelay: `${650 + i * 110}ms` }}
          >
            {c.hex}
            <span className="opacity-70">{["Base", "Acento", "Acción", "Texto"][i]}</span>
          </span>
        ))}
      </div>

      {/* Tarjeta de presentación */}
      <div className="absolute bottom-[2%] left-[8%] w-[50%] animate-entrada" style={r(1000)}>
        <div className="aspect-[1.75] -rotate-6 animate-flotar rounded-xl border-2 border-[#47bfd7]/60 bg-[#022b3a] p-[7%] shadow-[0_30px_60px_-20px_rgb(0_15_22/0.9)]" style={r(2600)}>
          <div className="flex h-full flex-col justify-between">
            <Image src="/logos/logotipo_blanco.svg" alt="" width={1080} height={303} className="h-auto w-[55%]" />
            <div className="space-y-1">
              <span className="block h-1 w-[45%] rounded-full bg-[#e1e5f2]/50" />
              <span className="block h-1 w-[30%] rounded-full bg-[#47bfd7]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
