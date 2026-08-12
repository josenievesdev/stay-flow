import { describe, expect, test } from "vitest";

import { casaRaizAdminContent } from "@/mocks/casa-raiz/admin";
import { casaRaizMedia } from "@/mocks/casa-raiz/media";
import { casaRaizProperties, foundingProperty } from "@/mocks/casa-raiz/properties";
import { casaRaizRates, casaRaizRooms } from "@/mocks/casa-raiz/rooms";

describe("Casa Raíz Pen foundation", () => {
  test("keeps permanent registry numbers and only 001 publishable", () => {
    const numbers = casaRaizProperties.map((property) => property.registryNumber);

    expect(numbers).toEqual(["001", "002", "003", "004"]);
    expect(new Set(numbers).size).toBe(numbers.length);
    expect(numbers.every((number) => /^\d{3}$/.test(number))).toBe(true);
    expect(foundingProperty).toMatchObject({
      active: true,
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

  test("centralizes DEMO rooms and rates", () => {
    expect(casaRaizRooms).toHaveLength(3);
    expect(casaRaizRates).toHaveLength(3);
    expect(casaRaizRooms.every((room) => room.classification === "demo")).toBe(true);
    expect(casaRaizRates.every((rate) => rate.classification === "demo")).toBe(true);
    expect(
      casaRaizRooms.every((room) => casaRaizRates.some((rate) => rate.id === room.rateId)),
    ).toBe(true);
  });

  test("uses unique local media with complete metadata", () => {
    const media = Object.values(casaRaizMedia);
    const paths = media.map((image) => image.src);

    expect(new Set(paths).size).toBe(paths.length);
    expect(
      media.every(
        (image) =>
          image.classification === "demo" &&
          image.src.startsWith("/images/casa-raiz/") &&
          image.alt.length > 0 &&
          image.width > 0 &&
          image.height > 0,
      ),
    ).toBe(true);
    expect(JSON.stringify(media)).not.toMatch(/https?:\/\//i);
  });

  test("matches the approved Pen administration groups", () => {
    expect(casaRaizAdminContent.navigation.map((group) => group.label)).toEqual([
      "Operación",
      "Alojamiento",
      "Contenido",
      "Administración",
    ]);
    expect(
      casaRaizAdminContent.navigation.flatMap((group) => group.items.map((item) => item.label)),
    ).toEqual([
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
  });
});
