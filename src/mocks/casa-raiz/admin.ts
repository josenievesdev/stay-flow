import type { IconName, PropertyStatus } from "@/types/casa-raiz";

interface AdminNavigationItem {
  readonly label: string;
  readonly href: string;
  readonly icon: IconName;
  readonly active?: boolean;
  readonly enabled: boolean;
}

interface AdminNavigationGroup {
  readonly label: string;
  readonly items: readonly AdminNavigationItem[];
}

/** Navigation and identities are DEMO data derived from the Pen admin foundation. */
export const casaRaizAdminContent = {
  brand: { name: "Casa Raíz", descriptor: "Consola de operaciones" },
  selectedProperty: {
    id: "property-001",
    registryNumber: "001",
    name: "Casa Raíz 001",
    locationAndStatus: "Centro histórico · abierta",
    status: "open" as PropertyStatus,
  },
  properties: [
    {
      id: "property-001",
      registryNumber: "001",
      name: "Casa Raíz 001",
      status: "open" as PropertyStatus,
    },
  ],
  navigation: [
    {
      label: "Operación",
      items: [
        { label: "Hoy", href: "/admin", icon: "sun", active: true, enabled: true },
        {
          label: "Disponibilidad",
          href: "/admin/disponibilidad",
          icon: "calendar",
          enabled: false,
        },
        { label: "Reservas", href: "/admin/reservas", icon: "book", enabled: false },
        { label: "Solicitudes", href: "/admin/solicitudes", icon: "inbox", enabled: false },
        { label: "Limpieza", href: "/admin/limpieza", icon: "spark", enabled: false },
        {
          label: "Mantenimiento",
          href: "/admin/mantenimiento",
          icon: "tool",
          enabled: false,
        },
      ],
    },
    {
      label: "Alojamiento",
      items: [
        {
          label: "Habitaciones y camas",
          href: "/admin/habitaciones",
          icon: "bed",
          enabled: false,
        },
        {
          label: "Tarifas y temporadas",
          href: "/admin/tarifas",
          icon: "tag",
          enabled: false,
        },
      ],
    },
    {
      label: "Contenido",
      items: [
        {
          label: "Fotografías",
          href: "/admin/fotografias",
          icon: "image",
          enabled: false,
        },
        { label: "Ficha de la casa", href: "/admin/ficha", icon: "home", enabled: false },
      ],
    },
    {
      label: "Administración",
      items: [
        {
          label: "Propiedades",
          href: "/admin/propiedades",
          icon: "building",
          enabled: false,
        },
        { label: "Huéspedes", href: "/admin/huespedes", icon: "guests", enabled: false },
        { label: "Equipo", href: "/admin/equipo", icon: "users", enabled: false },
        { label: "Ajustes", href: "/admin/ajustes", icon: "settings", enabled: false },
      ],
    },
  ] satisfies readonly AdminNavigationGroup[],
  operator: {
    name: "Lucía Martín",
    role: "Operaciones · DEMO",
    initials: "LM",
  },
  topbar: {
    breadcrumb: ["Casa Raíz 001", "Operación", "Hoy"],
    searchPlaceholder: "Buscar huésped, reserva…",
    primaryAction: "Nueva reserva",
  },
  todayLabel: "Operación · martes 11 de agosto · DEMO",
  demoNotice: "Consola base · sin datos reales, autenticación ni persistencia.",
} as const;
