import type { BookingContent } from "@/types/public";

export const bookingContent = {
  hero: {
    label: "Consulta directa",
    title: "Cuéntanos cómo quieres vivir la próxima estancia.",
    description:
      "Revisaremos la solicitud y continuaremos la conversación por WhatsApp. Este formulario todavía no reserva ni bloquea inventario.",
  },
  panel: {
    title: "Detalles de la consulta",
    description: "Completa los datos de la estancia y continúa por WhatsApp.",
    propertyLabel: "Sede",
    checkInLabel: "Entrada",
    checkOutLabel: "Salida",
    guestsLabel: "Huéspedes",
    submitLabel: "Consultar fechas",
    continueLabel: "Continuar",
  },
  form: {
    title: "Detalles de la consulta",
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
    submitLabel: "Continuar por WhatsApp",
    loadingLabel: "Preparando consulta…",
    requiredNote: "Los campos marcados son obligatorios.",
    demoNotice:
      "Esta consulta no confirma una reserva. El equipo verificará la disponibilidad y continuará la conversación por WhatsApp. No se guarda información en la base de datos.",
    errorSummary: "Revisa los campos señalados para continuar.",
    roomTypeOptions: [
      { value: "", label: "Selecciona una opción" },
      { value: "shared-room", label: "Compartida" },
      { value: "private-room", label: "Privada" },
      { value: "large-room", label: "Privada superior" },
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
