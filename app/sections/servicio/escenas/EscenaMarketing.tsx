// Escena del hero de Marketing: un celular con un reel patrocinado y, a su
// alrededor, lo que pasa cuando funciona: el alcance sube, la pauta rinde y
// llegan mensajes. Todo decorativo (aria-hidden), en HTML/CSS y con
// posiciones en % para que escale igual en móvil y escritorio.
// Colores fijos: la escena se ve igual en cualquier tema.

import { FaWhatsapp } from "react-icons/fa6";
import { LuBookmark, LuHeart, LuMessageCircle, LuPlay, LuSend, LuTrendingUp } from "react-icons/lu";

const r = (ms: number) => ({ animationDelay: `${ms}ms` });
const BARRAS = [34, 48, 42, 61, 70, 82, 100];

export default function EscenaMarketing() {
  return (
    <div aria-hidden className="relative mx-auto aspect-[10/9] w-full max-w-[34rem] select-none">
      {/* Celular */}
      <div
        className="absolute top-0 left-[10%] z-10 flex h-full w-[46%] animate-entrada flex-col overflow-hidden rounded-[1.6rem] border-[5px] border-[#0b4558] bg-white shadow-[0_40px_80px_-30px_rgb(0_15_22/0.9)]"
        style={r(150)}
      >
        <div className="flex items-center gap-2 px-3 pt-3 pb-2">
          <span className="size-6 shrink-0 rounded-full bg-linear-to-br from-[#47bfd7] to-[#fc2bb6] p-[2px]">
            <span className="block size-full rounded-full border-2 border-white bg-[#022b3a]" />
          </span>
          <span className="min-w-0 leading-none">
            <span className="block text-[11px] font-bold text-[#022b3a]">tumarca</span>
            <span className="block text-[9px] text-[#4a6170]">Patrocinado</span>
          </span>
        </div>
        {/* Reel */}
        <div className="relative mx-2 flex-1 overflow-hidden rounded-xl bg-linear-to-br from-[#47bfd7] via-[#2b7fa8] to-[#fc2bb6]">
          <div className="bg-halftone absolute inset-0 opacity-70" />
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid size-12 place-items-center rounded-full bg-white/90 text-[#022b3a] shadow-lg">
              <LuPlay className="ml-0.5 size-5 fill-current" />
            </span>
          </span>
          <span className="absolute bottom-2 left-2 rounded-full bg-black/35 px-2 py-0.5 text-[9px] font-bold text-white">
            Reel · 0:15
          </span>
        </div>
        <div className="flex items-center gap-2.5 px-3 pt-2.5 text-[#022b3a] [&_svg]:size-4 [&_svg]:stroke-[2.25]">
          <LuHeart className="fill-[#fc2bb6] text-[#fc2bb6]" />
          <LuMessageCircle />
          <LuSend />
          <LuBookmark className="ml-auto" />
        </div>
        <p className="px-3 pt-1.5 text-[10px] font-bold text-[#022b3a]">2,481 Me gusta</p>
        <div className="space-y-1 px-3 pt-1.5">
          <span className="block h-1.5 w-[85%] rounded-full bg-[#022b3a]/15" />
          <span className="block h-1.5 w-[60%] rounded-full bg-[#022b3a]/15" />
        </div>
        <span className="m-3 rounded-md bg-[#47bfd7] py-1.5 text-center text-[10px] font-bold text-[#022b3a]">
          Enviar mensaje
        </span>
      </div>

      {/* Alcance: curva que se dibuja */}
      <div className="absolute top-[6%] right-0 z-20 w-[44%] animate-entrada" style={r(450)}>
        <div className="animate-flotar rounded-2xl bg-white p-3 shadow-[0_24px_50px_-20px_rgb(0_15_22/0.8)]" style={r(2000)}>
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold tracking-[0.12em] text-[#4a6170] uppercase">Alcance</span>
            <LuTrendingUp className="size-4 stroke-[2.5] text-[#fc2bb6]" />
          </div>
          <p className="font-display text-3xl leading-none font-bold text-[#127c93]">+180%</p>
          <svg viewBox="0 0 120 36" className="mt-2 w-full overflow-visible">
            <path
              d="M2 32 C 20 30, 26 24, 40 24 S 62 14, 76 15 S 100 4, 118 3"
              fill="none"
              stroke="#47bfd7"
              strokeWidth="3"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="1"
              className="animate-trazar"
            />
            <circle cx="118" cy="3" r="3.5" fill="#fc2bb6" />
          </svg>
        </div>
      </div>

      {/* Retorno en pauta: barras que crecen */}
      <div className="absolute right-[3%] bottom-[22%] z-0 w-[40%] animate-entrada" style={r(650)}>
        <div className="rounded-2xl border border-[#47bfd7]/30 bg-[#063848] p-3 pl-[18%] shadow-[0_24px_50px_-20px_rgb(0_15_22/0.9)]">
          <div className="flex items-end justify-between gap-1">
            <div className="flex h-14 flex-1 items-end gap-[5%]">
              {BARRAS.map((h, i) => (
                <span
                  key={i}
                  className={`block flex-1 origin-bottom animate-crecer rounded-t-[3px] ${i === BARRAS.length - 1 ? "bg-[#fc2bb6]" : "bg-[#47bfd7]/80"}`}
                  style={{ height: `${h}%`, animationDelay: `${800 + i * 90}ms` }}
                />
              ))}
            </div>
          </div>
          <p className="mt-2 flex items-baseline justify-between text-[10px] text-[#9eadbb]">
            Retorno en pauta <b className="font-display text-xl leading-none text-white">3.2x</b>
          </p>
        </div>
      </div>

      {/* Mensaje nuevo */}
      <div className="absolute bottom-[3%] left-0 z-30 w-[60%] animate-entrada" style={r(900)}>
        <div className="animate-flotar flex items-center gap-2.5 rounded-2xl bg-white p-2.5 pr-3 shadow-[0_24px_50px_-18px_rgb(0_15_22/0.9)]" style={r(3200)}>
          <span className="relative grid size-8 shrink-0 place-items-center rounded-full bg-[#25d366] text-white">
            <span className="absolute inset-0 animate-pulso rounded-full bg-[#25d366]" />
            <FaWhatsapp className="relative size-4" />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block text-[10px] font-bold text-[#022b3a]">Nuevo mensaje · ahora</span>
            <span className="block truncate text-[10px] text-[#4a6170]">¿Tienen cita este sábado?</span>
          </span>
        </div>
      </div>
    </div>
  );
}
