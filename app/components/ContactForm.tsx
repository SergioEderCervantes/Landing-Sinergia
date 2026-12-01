"use client";

// Formulario "Evalúa mi negocio". Una pregunta a la vez, con barra de progreso.
//  - `servicio`: usa las preguntas de ese servicio (páginas /marketing, etc.).
//    Sin servicio (/contacto), la primera pregunta lo elige y el resto se arma solo.
//  - `incrustado`: va dentro de una página (títulos más chicos, sin "Regresar"
//    al inicio y sin robar el foco al cargar).
//  - Tipos de pregunta: texto, teléfono, texto largo, una opción y varias
//    opciones. Nada avanza solo: elegir marca la opción y se sigue con
//    "Siguiente" (decisión 2026-11-30: dar tiempo de revisar la respuesta).
//  - Errores en línea con aria-live; aviso de privacidad en el último paso.
// Las transiciones son CSS (animate-entrada) y se apagan con movimiento reducido.
// Móvil: cada paso debe caber en una pantalla (opciones en dos columnas,
// botones en una fila, títulos y márgenes más chicos).

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa6";
import { LuCheck } from "react-icons/lu";
import { Button } from "./ui";
import { cn } from "../lib/utils";
import { useContactForm } from "../hooks/useContactForm";
import { SITIO } from "../content/sitio";
import type { ServicioId } from "../content/servicios";
import { OPCIONES_SERVICIO, SEPARADOR_MULTI, armarPasos, preguntasDe, type Paso } from "../content/evaluacion";

type Props = {
  servicio?: ServicioId;
  incrustado?: boolean;
};

const leerMulti = (v: string) => (v ? v.split(SEPARADOR_MULTI) : []);

function validar(paso: Paso, valor: string): string | null {
  if (paso.opcional) return null;
  if (!valor.trim()) {
    if (paso.tipo === "opciones") return "Elige una opción para continuar.";
    if (paso.tipo === "multi") return "Marca al menos una opción para continuar.";
    return "Este dato es necesario para continuar.";
  }
  if (paso.tipo === "tel") {
    const digitos = valor.replace(/\D/g, "");
    if (digitos.length < 10 || digitos.length > 13) return "Escribe tu número a 10 dígitos.";
  }
  return null;
}

const campo =
  "w-full border-b-2 border-line-strong bg-transparent py-3 text-center text-xl text-lavender-web placeholder:text-lavender-web/25 transition-colors focus:border-shock-pink focus:outline-none sm:text-2xl";

const opcionBase =
  "flex min-h-12 items-center gap-2 rounded-ui border-2 px-3 py-2 text-left text-sm leading-tight font-bold transition-colors duration-300 odd:last:col-span-2 sm:min-h-14 sm:gap-3 sm:px-5 sm:text-base";
const opcionActiva = "border-shock-pink bg-shock-pink/15 text-lavender-web";
const opcionInactiva = "border-line-strong text-lavender-web/80 hover:border-teal hover:text-lavender-web";

export default function ContactForm({ servicio, incrustado = false }: Props) {
  const [indice, setIndice] = useState(0);
  const [datos, setDatos] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const { sendForm, isSubmitting, status } = useContactForm();

  // Servicio activo: el de la página, o el que se eligió en el primer paso.
  const elegir = !servicio;
  const servicioActivo: ServicioId | null = servicio ?? (datos.servicio ? (OPCIONES_SERVICIO[datos.servicio] ?? null) : null);
  const pasos = useMemo(() => armarPasos(servicioActivo, elegir), [servicioActivo, elegir]);

  const paso = pasos[indice];
  const ultimo = indice === pasos.length - 1;
  const valor = datos[paso.id] ?? "";

  // Al cambiar de pregunta (no al cargar), el foco va al título de la nueva si
  // es de opciones: el botón tocado desaparece y el foco no debe perderse.
  const [tocado, setTocado] = useState(false);
  const tituloRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (!tocado) return;
    if (paso.tipo === "opciones" || paso.tipo === "multi") tituloRef.current?.focus({ preventScroll: true });
  }, [indice, paso.tipo, tocado]);

  const cambiar = (v: string) => {
    setDatos((d) => {
      const nuevo = { ...d, [paso.id]: v };
      // Otro servicio = otros rangos de presupuesto: se vuelve a preguntar.
      if (paso.id === "servicio" && d.servicio !== v) delete nuevo.budget;
      return nuevo;
    });
    if (error) setError(null);
  };

  const enviar = async (valores: Record<string, string>) => {
    const detalles = servicioActivo
      ? preguntasDe(servicioActivo)
          .map((p) => `${p.label} ${valores[p.id]?.trim() || "—"}`)
          .join("\n")
      : "";
    await sendForm({ valores, vertical: servicioActivo ?? "general", detalles });
  };

  const siguiente = async (valorActual = valor) => {
    if (isSubmitting) return;
    setTocado(true);
    const problema = validar(paso, valorActual);
    if (problema) {
      setError(problema);
      return;
    }
    setError(null);
    if (!ultimo) {
      setIndice((i) => i + 1);
      return;
    }
    await enviar({ ...datos, [paso.id]: valorActual });
  };

  const atras = () => {
    if (indice === 0 || isSubmitting) return;
    setTocado(true);
    setError(null);
    setIndice((i) => i - 1);
  };

  const alTeclear = (e: KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void siguiente();
    }
  };

  // ── Éxito ───────────────────────────────────────────────────────────────
  if (status === "success") {
    return (
      <div className="flex animate-entrada flex-col items-center text-center" role="status">
        <p className="font-display text-lg font-bold uppercase text-teal">Evaluación recibida</p>
        <h2
          className={cn(
            "mt-2 font-display font-bold uppercase leading-[0.9]",
            incrustado ? "text-4xl md:text-5xl" : "text-5xl md:text-6xl",
          )}
        >
          ¡Gracias, {datos.name?.split(" ")[0] || "listo"}!
        </h2>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
          Revisamos tus respuestas y te escribimos por WhatsApp muy pronto. Si prefieres adelantar la plática,
          escríbenos tú primero.
        </p>
        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button href={SITIO.contacto.whatsappHref} size="lg">
            <FaWhatsapp aria-hidden className="size-5" />
            Escribir por WhatsApp
          </Button>
          {!incrustado && (
            <Button href="/" variant="secondary" size="lg">
              Volver al inicio
            </Button>
          )}
        </div>
      </div>
    );
  }

  // ── Pregunta actual ─────────────────────────────────────────────────────
  const errorId = `error-${paso.id}`;
  const conOpciones = paso.tipo === "opciones" || paso.tipo === "multi";
  const seleccion = paso.tipo === "multi" ? leerMulti(valor) : [];

  const pregunta = (
    // key: cada paso se monta de nuevo y entra con animación
      <div key={paso.id} className="animate-entrada">
        {conOpciones ? (
          <p
            ref={tituloRef}
            tabIndex={-1}
            id={`label-${paso.id}`}
            className={cn(
              "block text-center font-display font-bold uppercase leading-[0.95] text-balance outline-none",
              incrustado ? "text-2xl sm:text-3xl md:text-4xl" : "text-[1.65rem] sm:text-4xl md:text-5xl",
            )}
          >
            {paso.label}
          </p>
        ) : (
          <label
            htmlFor={paso.id}
            id={`label-${paso.id}`}
            className={cn(
              "block text-center font-display font-bold uppercase leading-[0.95] text-balance",
              incrustado ? "text-2xl sm:text-3xl md:text-4xl" : "text-[1.65rem] sm:text-4xl md:text-5xl",
            )}
          >
            {paso.label}
          </label>
        )}
        {paso.ayuda && <p className="mt-2 text-center text-sm text-muted sm:mt-3 sm:text-base">{paso.ayuda}</p>}

        <div className={cn("mx-auto max-w-xl", incrustado ? "mt-5 sm:mt-7" : "mt-5 sm:mt-8 md:mt-10")}>
          {paso.tipo === "opciones" ? (
            <div
              role="radiogroup"
              aria-labelledby={`label-${paso.id}`}
              aria-describedby={error ? errorId : undefined}
              className="grid grid-cols-2 gap-2 sm:gap-2.5"
            >
              {paso.opciones.map((op) => {
                const activo = valor === op;
                return (
                  <button
                    key={op}
                    type="button"
                    role="radio"
                    aria-checked={activo}
                    disabled={isSubmitting}
                    onClick={() => {
                      cambiar(op);

                    }}
                    className={cn(opcionBase, activo ? opcionActiva : opcionInactiva)}
                  >
                    {op}
                  </button>
                );
              })}
            </div>
          ) : paso.tipo === "multi" ? (
            <div
              role="group"
              aria-labelledby={`label-${paso.id}`}
              aria-describedby={error ? errorId : undefined}
              className="grid grid-cols-2 gap-2 sm:gap-2.5"
            >
              {paso.opciones.map((op) => {
                const activo = seleccion.includes(op);
                return (
                  <button
                    key={op}
                    type="button"
                    role="checkbox"
                    aria-checked={activo}
                    disabled={isSubmitting}
                    onClick={() => {
                      const nueva = activo ? seleccion.filter((s) => s !== op) : [...seleccion, op];
                      // Se respeta el orden de las opciones, no el de los toques
                      cambiar(paso.opciones.filter((o) => nueva.includes(o)).join(SEPARADOR_MULTI));
                    }}
                    className={cn(opcionBase, activo ? opcionActiva : opcionInactiva)}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "inline-flex size-5 shrink-0 items-center justify-center rounded-md border-2 sm:size-6 transition-colors duration-300",
                        activo ? "border-shock-pink bg-shock-pink text-white" : "border-line-strong",
                      )}
                    >
                      {activo && <LuCheck className="size-3.5 stroke-[3] sm:size-4" />}
                    </span>
                    {op}
                  </button>
                );
              })}
            </div>
          ) : paso.tipo === "textarea" ? (
            <textarea
              id={paso.id}
              autoFocus={tocado}
              rows={3}
              className={cn(campo, "resize-none text-lg sm:text-xl")}
              placeholder={paso.placeholder}
              value={valor}
              onChange={(e) => cambiar(e.target.value)}
              onKeyDown={alTeclear}
              aria-invalid={!!error}
              aria-describedby={error ? errorId : undefined}
              disabled={isSubmitting}
            />
          ) : (
            <input
              id={paso.id}
              // Al cargar no se enfoca: en una página de servicio movería la vista.
              autoFocus={tocado || (!incrustado && indice === 0)}
              type={paso.tipo}
              inputMode={paso.tipo === "tel" ? "tel" : undefined}
              autoComplete={paso.autoComplete ?? "off"}
              className={cn(campo, !incrustado && "md:text-3xl")}
              placeholder={paso.placeholder}
              value={valor}
              onChange={(e) => cambiar(e.target.value)}
              onKeyDown={alTeclear}
              aria-invalid={!!error}
              aria-describedby={error ? errorId : undefined}
              disabled={isSubmitting}
            />
          )}

          <p id={errorId} aria-live="polite" className="mt-2 min-h-5 text-center text-sm font-medium text-pink-texto sm:mt-3 sm:min-h-6">
            {error}
          </p>

          {status === "error" && (
            <p role="alert" className="mt-2 rounded-ui border border-shock-pink/40 bg-shock-pink/10 px-4 py-3 text-center text-sm">
              No pudimos enviar tu información. Revisa tu conexión e inténtalo de nuevo, o escríbenos por{" "}
              <a href={SITIO.contacto.whatsappHref} className="font-bold text-teal underline underline-offset-4">
                WhatsApp
              </a>
              .
            </p>
          )}
        </div>
      </div>
  );

  return (
    <div className="w-full">
      {/* Progreso */}
      <div className={incrustado ? "mb-5 sm:mb-8" : "mb-5 sm:mb-10 md:mb-14"}>
        <div className="flex gap-1.5" aria-hidden>
          {pasos.map((p, i) => (
            <span
              key={p.id}
              className={cn(
                "h-1.5 flex-1 rounded-full transition-colors duration-500",
                i < indice ? "bg-teal" : i === indice ? "bg-shock-pink" : "bg-line-strong",
              )}
            />
          ))}
        </div>
        <p className="mt-2 text-center text-xs text-subtle sm:mt-3 sm:text-sm">
          Paso {indice + 1} de {pasos.length}
        </p>
      </div>

      {pregunta}

      {/* Navegación: siempre con botón principal (nada avanza solo). */}
      {/* Móvil: Atrás y Siguiente en una sola fila para no gastar alto. */}
      <div className="mx-auto mt-4 flex max-w-xl gap-3 sm:mt-6 sm:justify-center">
        {indice === 0 ? (
          !incrustado && (
            <Button href="/" variant="secondary" fullWidth={false} className="shrink-0 px-4 sm:w-40 sm:px-6">
              Regresar
            </Button>
          )
        ) : (
          <Button variant="secondary" onClick={atras} disabled={isSubmitting} fullWidth={false} className="shrink-0 px-4 sm:w-40 sm:px-6">
            Atrás
          </Button>
        )}
        <Button onClick={() => void siguiente()} disabled={isSubmitting} arrow={!ultimo} className="min-w-0 flex-1 sm:min-w-40 sm:flex-none">
          {isSubmitting
            ? "Enviando…"
            : ultimo
              ? "Enviar evaluación"
              : paso.opcional && !valor
                ? "Omitir"
                : paso.tipo === "multi"
                  ? "Continuar"
                  : "Siguiente"}
        </Button>
      </div>

      {ultimo && (
        <p className="mx-auto mt-3 max-w-md text-center text-xs sm:mt-5 leading-relaxed text-subtle">
          Al enviar aceptas nuestro{" "}
          <Link href={SITIO.legal.avisoPrivacidad} prefetch={false} className="underline underline-offset-4 hover:text-teal">
            aviso de privacidad
          </Link>
          . Solo usamos tus datos para contactarte sobre tu evaluación.
        </p>
      )}
    </div>
  );
}
