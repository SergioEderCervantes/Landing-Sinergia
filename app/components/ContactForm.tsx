"use client";

// Formulario "Evalúa mi negocio" (M7). Se conserva la idea que funcionaba:
// una pregunta a la vez con barra de progreso. Cambios:
//  - Piel de marca (Apotek, colores, botones del sistema).
//  - Errores en línea (aria-live) en vez de alert(); se explica por qué no avanza.
//  - Presupuesto y "¿cómo nos encontraste?" son opciones tocables, no texto
//    libre ni un <select> nativo. Al elegir una opción se avanza solo.
//  - Aviso de privacidad en el último paso y pantalla de éxito con siguiente paso.
//  - Móvil primero: campos de 18 px o más (iOS no hace zoom) y botones de 48 px.
// Las transiciones son CSS (animate-entrada) y se apagan con movimiento reducido.

import { useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa6";
import { Button } from "./ui";
import { cn } from "../lib/utils";
import { useContactForm } from "../hooks/useContactForm";
import { SITIO } from "../content/sitio";

type Paso =
  | { id: string; label: string; ayuda?: string; tipo: "text" | "email" | "textarea"; placeholder: string; opcional?: boolean }
  | { id: string; label: string; ayuda?: string; tipo: "opciones"; opciones: string[]; opcional?: boolean };

const PASOS: Paso[] = [
  { id: "name", label: "¿Cómo te llamas?", tipo: "text", placeholder: "Tu nombre completo" },
  { id: "email", label: "¿A qué correo te escribimos?", tipo: "email", placeholder: "tu@correo.com" },
  { id: "brand", label: "¿Cómo se llama tu marca o negocio?", tipo: "text", placeholder: "Nombre de tu negocio" },
  {
    id: "brand_story",
    label: "Cuéntanos un poco de tu marca",
    ayuda: "Qué haces y qué te gustaría lograr. Opcional.",
    tipo: "textarea",
    placeholder: "Ej.: vendemos… y queremos más clientes en…",
    opcional: true,
  },
  {
    id: "website",
    label: "¿Tienes sitio web o redes?",
    ayuda: "Opcional.",
    tipo: "text",
    placeholder: "sitio.com o @usuario",
    opcional: true,
  },
  {
    id: "budget",
    label: "¿Con qué presupuesto mensual cuentas?",
    ayuda: "Aproximado, en pesos mexicanos.",
    tipo: "opciones",
    opciones: ["Menos de $10,000", "$10,000 – $25,000", "$25,000 – $50,000", "Más de $50,000", "Aún no lo sé"],
  },
  {
    id: "source",
    label: "¿Cómo nos encontraste?",
    tipo: "opciones",
    opciones: ["Anuncios", "Redes sociales", "Google", "Recomendación", "Otro"],
  },
];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validar(paso: Paso, valor: string): string | null {
  if (paso.opcional) return null;
  if (!valor.trim()) return paso.tipo === "opciones" ? "Elige una opción para continuar." : "Este dato es necesario para continuar.";
  if (paso.tipo === "email" && !EMAIL.test(valor.trim())) return "Revisa el correo: parece incompleto.";
  return null;
}

const campo =
  "w-full border-b-2 border-line-strong bg-transparent py-3 text-center text-xl text-lavender-web placeholder:text-lavender-web/25 transition-colors focus:border-shock-pink focus:outline-none sm:text-2xl md:text-3xl";

export default function ContactForm() {
  const [indice, setIndice] = useState(0);
  const [datos, setDatos] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const { sendForm, isSubmitting, status } = useContactForm();

  const paso = PASOS[indice];
  const ultimo = indice === PASOS.length - 1;
  const valor = datos[paso.id] ?? "";

  const cambiar = (v: string) => {
    setDatos((d) => ({ ...d, [paso.id]: v }));
    if (error) setError(null);
  };

  const siguiente = async (valorActual = valor) => {
    if (isSubmitting) return;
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
    await sendForm({ ...datos, [paso.id]: valorActual });
  };

  const atras = () => {
    if (indice === 0 || isSubmitting) return;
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
        <h2 className="mt-2 font-display text-5xl font-bold uppercase leading-[0.9] md:text-7xl">
          ¡Gracias, {datos.name?.split(" ")[0] || "listo"}!
        </h2>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
          Revisamos tu información y te escribimos muy pronto. Si prefieres adelantar la plática,
          escríbenos por WhatsApp.
        </p>
        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button href={SITIO.contacto.whatsappHref} size="lg">
            <FaWhatsapp aria-hidden className="size-5" />
            Escribir por WhatsApp
          </Button>
          <Button href="/" variant="secondary" size="lg">
            Volver al inicio
          </Button>
        </div>
      </div>
    );
  }

  // ── Pregunta actual ─────────────────────────────────────────────────────
  const errorId = `error-${paso.id}`;
  return (
    <div className="w-full">
      {/* Progreso */}
      <div className="mb-10 md:mb-14">
        <div className="flex gap-1.5" aria-hidden>
          {PASOS.map((p, i) => (
            <span
              key={p.id}
              className={cn(
                "h-1.5 flex-1 rounded-full transition-colors duration-500",
                i < indice ? "bg-teal" : i === indice ? "bg-shock-pink" : "bg-line-strong",
              )}
            />
          ))}
        </div>
        <p className="mt-3 text-center text-sm text-subtle">
          Paso {indice + 1} de {PASOS.length}
        </p>
      </div>

      {/* key: cada paso se monta de nuevo y entra con animación */}
      <div key={paso.id} className="animate-entrada">
        <label
          htmlFor={paso.tipo === "opciones" ? undefined : paso.id}
          id={`label-${paso.id}`}
          className="block text-center font-display text-4xl font-bold uppercase leading-[0.95] text-balance md:text-6xl"
        >
          {paso.label}
        </label>
        {paso.ayuda && <p className="mt-3 text-center text-base text-muted">{paso.ayuda}</p>}

        <div className="mx-auto mt-8 max-w-xl md:mt-10">
          {paso.tipo === "opciones" ? (
            <div role="radiogroup" aria-labelledby={`label-${paso.id}`} aria-describedby={error ? errorId : undefined} className="grid gap-2.5 sm:grid-cols-2">
              {paso.opciones.map((op) => {
                const activo = valor === op;
                return (
                  <button
                    key={op}
                    type="button"
                    role="radio"
                    aria-checked={activo}
                    onClick={() => {
                      cambiar(op);
                      // Elegir una opción avanza sola (menos toques en el celular)
                      if (!ultimo) setTimeout(() => void siguiente(op), 220);
                    }}
                    className={cn(
                      "min-h-14 rounded-ui border-2 px-5 text-left text-base font-bold transition-colors duration-300",
                      activo
                        ? "border-shock-pink bg-shock-pink/15 text-lavender-web"
                        : "border-line-strong text-lavender-web/80 hover:border-teal hover:text-lavender-web",
                    )}
                  >
                    {op}
                  </button>
                );
              })}
            </div>
          ) : paso.tipo === "textarea" ? (
            <textarea
              id={paso.id}
              autoFocus
              rows={3}
              className={cn(campo, "resize-none text-lg sm:text-xl md:text-2xl")}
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
              autoFocus
              type={paso.tipo}
              inputMode={paso.tipo === "email" ? "email" : undefined}
              autoComplete={paso.id === "name" ? "name" : paso.id === "email" ? "email" : paso.id === "brand" ? "organization" : "off"}
              className={campo}
              placeholder={paso.placeholder}
              value={valor}
              onChange={(e) => cambiar(e.target.value)}
              onKeyDown={alTeclear}
              aria-invalid={!!error}
              aria-describedby={error ? errorId : undefined}
              disabled={isSubmitting}
            />
          )}

          <p id={errorId} aria-live="polite" className="mt-3 min-h-6 text-center text-sm font-medium text-pink-texto">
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

      {/* Navegación */}
      <div className="mx-auto mt-8 flex max-w-xl flex-col-reverse gap-3 sm:flex-row sm:justify-center">
        {indice === 0 ? (
          <Button href="/" variant="secondary" className="sm:w-40">
            Regresar
          </Button>
        ) : (
          <Button variant="secondary" onClick={atras} disabled={isSubmitting} className="sm:w-40">
            Atrás
          </Button>
        )}
        <Button onClick={() => void siguiente()} disabled={isSubmitting} arrow={!ultimo} className="sm:min-w-40">
          {isSubmitting ? "Enviando…" : ultimo ? "Enviar evaluación" : paso.opcional && !valor ? "Omitir" : "Siguiente"}
        </Button>
      </div>

      {ultimo && (
        <p className="mx-auto mt-5 max-w-md text-center text-xs leading-relaxed text-subtle">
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
