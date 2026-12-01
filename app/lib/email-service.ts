import emailjs from "@emailjs/browser";

// ⚠️ La plantilla de EmailJS debe usar {{telefono}} (antes {{email}}) y
// {{detalles}} (respuestas propias del servicio). {{vertical}} indica el
// servicio: marketing | branding | software | general.
export interface ContactFormData {
  name: string;
  telefono: string;
  brand: string;
  brand_story: string;
  website: string;
  budget: string;
  source: string;
  vertical: string;
  detalles: string;
}

interface EmailService {
  sendContactForm(data: ContactFormData): Promise<void>;
}

class EmailJsService implements EmailService {
  private readonly serviceId: string;
  private readonly templateId: string;
  private readonly publicKey: string;

  constructor() {
    this.serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "";
    this.templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "";
    this.publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "";
  }

  async sendContactForm(data: ContactFormData): Promise<void> {
    // Se revisa al enviar (no al cargar): el formulario vive en varias páginas.
    if (!this.serviceId || !this.templateId || !this.publicKey) {
      console.error("EmailJS: Missing environment variables");
      throw new Error("No pudimos enviar tu mensaje. Intenta de nuevo.");
    }
    const templateData = { ...data, submitted_at: new Date().toLocaleString("es-MX") };
    try {
      const response = await emailjs.send(this.serviceId, this.templateId, templateData, this.publicKey);
      if (response.status !== 200) {
        throw new Error("Email send failed");
      }
    } catch (error) {
      console.error("EmailJS Error:", error);
      throw new Error("No pudimos enviar tu mensaje. Intenta de nuevo.");
    }
  }
}

// Aquí iría otro EmailService si después se conecta un backend propio.
export const emailService: EmailService = new EmailJsService();
