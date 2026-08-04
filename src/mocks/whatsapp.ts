import type { ContactContent } from "@/types/public";

// Provisional by design: buildWhatsAppUrl blocks this number in production.
export const whatsappConfig = {
  phoneE164: "15550102345",
  isProvisional: true,
  productionWarning:
    "El número de WhatsApp es provisional. Configura un número real antes de habilitar envíos en producción.",
} as const satisfies ContactContent["whatsapp"];
