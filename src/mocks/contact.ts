import type { ContactContent } from "@/types/public";
import { whatsappConfig } from "@/mocks/whatsapp";

export const contactContent = {
  hero: {
    label: "Contacto directo",
    title: "La conversación empieza antes de abrir la puerta.",
    description:
      "Escríbenos para consultar una estancia, una sede o el desarrollo de la colección. Los canales actuales son demostrativos.",
  },
  channels: [
    {
      id: "whatsapp",
      label: "WhatsApp",
      value: "+1 555 010 2345 · demostración",
      href: "/contacto#consulta",
      icon: "message",
      provisional: true,
    },
    {
      id: "phone",
      label: "Teléfono",
      value: "Número pendiente de confirmar",
      href: "/contacto#consulta",
      icon: "phone",
      provisional: true,
    },
    {
      id: "email",
      label: "Correo",
      value: "hola@casaraiz.example",
      href: "mailto:hola@casaraiz.example",
      icon: "inbox",
      provisional: true,
    },
  ],
  responseNote:
    "Horario y tiempo de respuesta pendientes de confirmar con la cliente.",
  privacyHref: "/contacto#politica-datos",
  whatsapp: whatsappConfig,
} as const satisfies ContactContent;
