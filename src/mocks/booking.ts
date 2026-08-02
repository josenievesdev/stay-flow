import type { BookingContent } from "@/types/public";

export const bookingContent = {
  hero: {
    label: "Consulta directa",
    title: "Cuéntanos cómo quieres vivir la próxima estancia.",
    description:
      "Revisaremos la solicitud y continuaremos la conversación por WhatsApp. Este formulario todavía no reserva ni bloquea inventario.",
  },
  panel: {
    title: "¿Cuándo quieres venir?",
    description: "Completa lo esencial y continúa al formulario de consulta.",
    propertyLabel: "Sede",
    checkInLabel: "Entrada",
    checkOutLabel: "Salida",
    guestsLabel: "Huéspedes",
    submitLabel: "Abrir disponibilidad",
    continueLabel: "Continuar consulta",
  },
  form: {
    title: "Solicitud de estancia",
    description:
      "Comparte los datos del viaje. La casa confirmará disponibilidad y condiciones antes de cualquier reserva.",
    propertyLabel: "Sede",
    checkInLabel: "Fecha de entrada",
    checkOutLabel: "Fecha de salida",
    guestsLabel: "Cantidad de huéspedes",
    roomTypeLabel: "Tipo de habitación",
    nameLabel: "Nombre completo",
    phoneLabel: "Teléfono con código de país",
    emailLabel: "Correo electrónico (opcional)",
    messageLabel: "Mensaje (opcional)",
    privacyLabel:
      "Acepto que mis datos se usen para responder esta consulta. Política provisional pendiente de validación.",
    submitLabel: "Enviar consulta por WhatsApp",
    loadingLabel: "Preparando consulta…",
    requiredNote: "Los campos marcados son obligatorios.",
    demoNotice:
      "Demostración: no se guarda información y el número de WhatsApp debe reemplazarse antes de producción.",
    errorSummary: "Revisa los campos señalados para continuar.",
    roomTypeOptions: [
      { value: "", label: "Selecciona una opción" },
      { value: "flexible", label: "Quiero una recomendación" },
      { value: "shared-room", label: "Habitación compartida" },
      { value: "private-room", label: "Habitación privada" },
      { value: "large-room", label: "Habitación privada superior" },
      { value: "group", label: "Viaje en grupo" },
    ],
    guestOptions: [
      { value: "", label: "Selecciona" },
      { value: "1", label: "1 huésped" },
      { value: "2", label: "2 huéspedes" },
      { value: "3", label: "3 huéspedes" },
      { value: "4", label: "4 huéspedes" },
      { value: "5", label: "5 huéspedes" },
      { value: "6", label: "6 o más huéspedes" },
    ],
  },
} as const satisfies BookingContent;
