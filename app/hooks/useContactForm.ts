'use client';

import { useState } from 'react';
import { emailService, type ContactFormData } from '../lib/email-service';

export type FormStatus = 'idle' | 'sending' | 'success' | 'error';

/** Lo que manda el formulario: datos comunes + servicio + resumen de sus respuestas. */
export type EnvioEvaluacion = {
  valores: Record<string, string>;
  vertical: string;
  detalles: string;
};

export function useContactForm() {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [error, setError] = useState<string | null>(null);

  const sendForm = async ({ valores, vertical, detalles }: EnvioEvaluacion) => {
    setStatus('sending');
    setError(null);

    try {
      const data: ContactFormData = {
        name: valores.name || '',
        telefono: valores.telefono || '',
        brand: valores.brand || '',
        brand_story: valores.brand_story || '',
        website: valores.website || '',
        budget: valores.budget || '',
        source: valores.source || '',
        vertical,
        detalles,
      };
      await emailService.sendContactForm(data);
      setStatus('success');
      return true;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error al enviar el formulario';
      setError(message);
      setStatus('error');
      return false;
    }
  };

  return {
    sendForm,
    status,
    error,
    isSubmitting: status === 'sending',
  };
}
