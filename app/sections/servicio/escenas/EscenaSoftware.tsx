// Escena del hero de Software: el sitio en el navegador, el código que lo
// mueve, su puntaje de rendimiento y una automatización conectando
// Formulario → CRM → WhatsApp. Decorativa (aria-hidden), en HTML/CSS,
// posiciones en % para escalar igual en móvil y escritorio.

import { FaWhatsapp } from "react-icons/fa6";
import { LuDatabase, LuFileText, LuLock } from "react-icons/lu";

const r = (ms: number) => ({ animationDelay: `${ms}ms` });

// Líneas de código: [sangría, [texto, color][]]
const CODIGO: [number, [string, string][]][] = [
  [0, [["const ", "#fc2bb6"], ["lead", "#e1e5f2"], [" = ", "#9eadbb"], ["await ", "#fc2bb6"], ["form.enviar()", "#47bfd7"]]],
  [0, [["await ", "#fc2bb6"], ["crm.", "#e1e5f2"], ["crear", "#47bfd7"], ["(lead)", "#9eadbb"]]],
  [0, [["whatsapp.", "#e1e5f2"], ["responder", "#47bfd7"], ["(lead, {", "#9eadbb"]]],
  [1, [["plantilla: ", "#9eadbb"], ['"bienvenida"', "#7ee0b5"]]],
  [0, [["})", "#9eadbb"]]],
];

const NODOS = [
  { icono: LuFileText, label: "Formulario" },
  { icono: LuDatabase, label: "CRM" },
  { icono: FaWhatsapp, label: "WhatsApp" },
];

export default function EscenaSoftware() {
  return (
    <div aria-hidden className="relative mx-auto aspect-[10/9] w-full max-w-[34rem] select-none">
      {/* Navegador con el sitio */}
      <div
        className="absolute top-0 left-0 h-[60%] w-[82%] animate-entrada overflow-hidden rounded-xl bg-white shadow-[0_40px_80px_-30px_rgb(0_15_22/0.9)]"
        style={r(150)}
      >
        <div className="flex items-center gap-1.5 border-b border-[#022b3a]/10 bg-[#f2f4fa] px-3 py-2">
          <span className="size-2 rounded-full bg-[#fc2bb6]" />
          <span className="size-2 rounded-full bg-[#47bfd7]" />
          <span className="size-2 rounded-full bg-[#022b3a]/25" />
          <span className="ml-2 flex flex-1 items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[9px] text-[#4a6170]">
            <LuLock className="size-2.5" /> tumarca.mx
          </span>
        </div>
        <div className="p-[5%]">
          <div className="flex items-center justify-between">
            <span className="h-2 w-[18%] rounded-full bg-[#022b3a]" />
            <span className="flex gap-1.5">
              {[0, 1, 2].map((i) => (
                <span key={i} className="h-1.5 w-5 rounded-full bg-[#022b3a]/20" />
              ))}
            </span>
          </div>
          <div className="mt-[6%] space-y-1.5">
            <span className="block h-3.5 w-[70%] rounded bg-[#022b3a]" />
            <span className="block h-3.5 w-[48%] rounded bg-[#47bfd7]" />
            <span className="block h-1.5 w-[60%] rounded-full bg-[#022b3a]/20" />
          </div>
          <span className="mt-[5%] inline-block rounded-md bg-[#fc2bb6] px-3 py-1 text-[9px] font-bold text-white">
            Agenda tu cita
          </span>
          <div className="mt-[6%] grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-8 rounded-md bg-[#e1e5f2]" />
            ))}
          </div>
        </div>
      </div>

      {/* Editor de código */}
      <div
        className="absolute top-[34%] right-0 z-10 w-[60%] animate-entrada overflow-hidden rounded-xl border border-[#47bfd7]/30 bg-[#011d27] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)]"
        style={r(450)}
      >
        <div className="flex items-center gap-2 border-b border-white/10 px-3 py-1.5 text-[9px] text-[#9eadbb]">
          <span className="rounded bg-white/10 px-1.5 py-0.5 text-[#e1e5f2]">automatizar.ts</span>
        </div>
        <pre className="overflow-hidden p-3 font-mono text-[9.5px] leading-[1.7] sm:text-[10.5px]">
          {CODIGO.map(([sangria, partes], i) => (
            <span key={i} className="block animate-entrada whitespace-nowrap" style={r(700 + i * 160)}>
              <span className="mr-3 inline-block w-3 text-right text-white/25">{i + 1}</span>
              {sangria ? "  " : ""}
              {partes.map(([t, c], j) => (
                <span key={j} style={{ color: c }}>
                  {t}
                </span>
              ))}
              {i === CODIGO.length - 1 && <span className="ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 animate-parpadeo bg-[#47bfd7]" />}
            </span>
          ))}
        </pre>
      </div>

      {/* Puntaje de rendimiento */}
      <div className="absolute top-[64%] left-[3%] z-20 w-[30%] animate-entrada" style={r(900)}>
        <div className="flex animate-flotar flex-col items-center rounded-2xl bg-white p-3 shadow-[0_24px_50px_-18px_rgb(0_15_22/0.9)]" style={r(2400)}>
          <div className="relative w-[62%]">
          <svg viewBox="0 0 44 44" className="w-full -rotate-90">
            <circle cx="22" cy="22" r="18" fill="none" stroke="#e1e5f2" strokeWidth="5" />
            <circle
              cx="22"
              cy="22"
              r="18"
              fill="none"
              stroke="#0f9d58"
              strokeWidth="5"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="0.94 1"
              className="animate-trazar"
            />
          </svg>
          <span className="absolute inset-0 grid place-items-center font-display text-2xl leading-none font-bold text-[#022b3a]">94</span>
          </div>
          <span className="mt-1.5 text-[9px] font-bold tracking-[0.1em] text-[#4a6170] uppercase">Rendimiento</span>
        </div>
      </div>

      {/* Automatización */}
      <div className="absolute right-0 bottom-[2%] z-20 w-[64%] animate-entrada" style={r(1100)}>
        <div className="relative flex items-center justify-between rounded-2xl border border-[#47bfd7]/30 bg-[#063848]/95 px-3 py-3">
          {/* Línea que une los nodos, con un punto que la recorre */}
          <span className="absolute inset-x-[16%] top-[42%] h-0.5 bg-[repeating-linear-gradient(90deg,#47bfd7_0_6px,transparent_6px_10px)] opacity-60" />
          {NODOS.map(({ icono: Icono, label }, i) => (
            <span key={label} className="relative flex flex-col items-center gap-1">
              <span
                className={`grid size-8 place-items-center rounded-lg ${i === 2 ? "bg-[#25d366] text-white" : "bg-[#022b3a] text-[#47bfd7]"} ring-2 ring-[#063848]`}
              >
                {i === 2 && <span className="absolute top-0 size-8 animate-pulso rounded-lg bg-[#25d366]" />}
                <Icono className="relative size-4" />
              </span>
              <span className="text-[9px] font-bold text-[#e1e5f2]">{label}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
