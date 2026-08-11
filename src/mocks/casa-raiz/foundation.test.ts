import { describe, expect, test } from "vitest";

import { casaRaizAdminContent } from "@/mocks/casa-raiz/admin";
import { casaRaizAvailability } from "@/mocks/casa-raiz/availability";
import { casaRaizGuests } from "@/mocks/casa-raiz/guests";
import { casaRaizMedia } from "@/mocks/casa-raiz/media";
import { casaRaizProperties, foundingProperty } from "@/mocks/casa-raiz/properties";
import { casaRaizReservations } from "@/mocks/casa-raiz/reservations";
import { casaRaizBeds, casaRaizRates, casaRaizRooms } from "@/mocks/casa-raiz/rooms";
import { casaRaizStayRequests } from "@/mocks/casa-raiz/stay-requests";
import { casaRaizTeam } from "@/mocks/casa-raiz/team";
import { stitchMedia } from "@/mocks/media";

describe("Casa Raíz Pen foundation", () => {
  test("keeps permanent, unique registry numbers and only 001 active", () => {
    const numbers = casaRaizProperties.map((property) => property.registryNumber);

    expect(numbers).toEqual(["001", "002", "003", "004"]);
    expect(new Set(numbers).size).toBe(numbers.length);
    expect(foundingProperty).toMatchObject({
      active: true,
      classification: "provisional",
      publishable: true,
      registryNumber: "001",
      status: "open",
    });
    expect(
      casaRaizProperties
        .slice(1)
        .every(
          (property) =>
            property.classification === "demo" && !property.active && !property.publishable,
        ),
    ).toBe(true);
  });

  test("marks room inventory and operational collections as DEMO or empty", () => {
    expect(
      casaRaizRooms.every(
        (room) =>
          room.classification === "demo" && room.capacity === null && room.bedCount === null,
      ),
    ).toBe(true);
    expect(casaRaizAvailability).toHaveLength(0);
    expect(casaRaizBeds).toHaveLength(0);
    expect(casaRaizGuests).toHaveLength(0);
    expect(casaRaizRates).toHaveLength(0);
    expect(casaRaizReservations).toHaveLength(0);
    expect(casaRaizStayRequests).toHaveLength(0);
    expect(casaRaizTeam).toHaveLength(0);
  });

  test("contains the approved administrative navigation without enabling phase 2 views", () => {
    expect(casaRaizAdminContent.navigation.map((group) => group.label)).toEqual([
      "Operación",
      "Alojamiento",
      "Contenido",
      "Administración",
    ]);
    const itemLabels: string[] = [];
    const enabledItems: string[] = [];
    for (const group of casaRaizAdminContent.navigation) {
      for (const item of group.items) {
        itemLabels.push(item.label);
        if (item.enabled) enabledItems.push(item.label);
      }
    }

    expect(itemLabels).toEqual([
        "Hoy",
        "Disponibilidad",
        "Reservas",
        "Solicitudes",
        "Limpieza",
        "Mantenimiento",
        "Habitaciones y camas",
        "Tarifas y temporadas",
        "Fotografías",
        "Ficha de la casa",
        "Propiedades",
        "Huéspedes",
        "Equipo",
        "Ajustes",
      ]);
    expect(enabledItems).toEqual(["Hoy"]);
  });

  test("uses centralized local assets without temporary providers", () => {
    expect(
      Object.values(casaRaizMedia).every(
        (image) => image.classification === "demo" && image.src.startsWith("/images/casa-raiz/"),
      ),
    ).toBe(true);

    const serializedMedia = JSON.stringify({ casaRaizMedia, stitchMedia });
    expect(serializedMedia).not.toMatch(/googleusercontent\.com|lh3\.googleusercontent\.com/i);
    expect(serializedMedia).not.toMatch(/claude|stitch\.google/i);
  });
});
