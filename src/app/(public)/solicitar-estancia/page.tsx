import type { Metadata } from "next";

import { PublicShell } from "@/components/casa-raiz/public/public-shell";
import { Button } from "@/components/casa-raiz/ui/button";
import { Input, Select } from "@/components/casa-raiz/ui/form-controls";
import { SectionLabel } from "@/components/casa-raiz/ui/typography";
import { casaRaizPublicContent } from "@/mocks/casa-raiz/content";
import { casaRaizProperties } from "@/mocks/casa-raiz/properties";

export const metadata: Metadata = {
  title: "Solicitar estancia",
  description: "Foundation del flujo de solicitud directa de Casa Raíz.",
};

export default async function StayRequestPage({
  searchParams,
}: PageProps<"/solicitar-estancia">) {
  const query = await searchParams;
  const { stayRequestPage } = casaRaizPublicContent;
  const propertyOptions = casaRaizProperties
    .filter((property) => property.publishable)
    .map((property) => ({ label: property.publicName, value: property.id }));
  const roomTypeParam = typeof query.habitacion === "string" ? query.habitacion : "";
  const requestedRoomType = stayRequestPage.roomTypeOptions.some(
    (option) => option.value === roomTypeParam,
  )
    ? roomTypeParam
    : "";
  const isGroup = query.tipo === "grupo";

  return (
    <PublicShell>
      <main className="cr-request-page" id="main-content" tabIndex={-1}>
        <header>
          <SectionLabel>{stayRequestPage.eyebrow}</SectionLabel>
          <h1>{stayRequestPage.title}</h1>
          <p>{stayRequestPage.description}</p>
        </header>

        <div className="cr-request-page__layout">
          <form aria-describedby="cr-request-notice" className="cr-request-form">
            <fieldset disabled>
              <legend>Datos de la estancia</legend>
              <div className="cr-request-form__row">
                <Select
                  defaultValue={propertyOptions[0]?.value}
                  id="request-property"
                  label="Casa"
                  name="propertyId"
                  options={propertyOptions}
                />
                <Input id="request-check-in" label="Llegada" name="checkIn" type="date" />
                <Input id="request-check-out" label="Salida" name="checkOut" type="date" />
              </div>
              <div className="cr-request-form__row cr-request-form__row--secondary">
                <Select
                  defaultValue={requestedRoomType}
                  id="request-room-type"
                  label="Alojamiento"
                  name="roomType"
                  options={stayRequestPage.roomTypeOptions}
                />
                <Input id="request-name" label="Nombre" name="fullName" placeholder="Nombre y apellidos" />
                <Input
                  defaultValue={isGroup ? 8 : 2}
                  id="request-guests"
                  label="Huéspedes"
                  min={1}
                  name="guestCount"
                  type="number"
                />
              </div>
              <Button disabled icon="arrow-right" type="submit">
                {stayRequestPage.submitLabel}
              </Button>
            </fieldset>
          </form>

          <aside className="cr-request-summary">
            <p>Antes de enviar</p>
            <h2>Una solicitud, no una reserva.</h2>
            <p id="cr-request-notice">{stayRequestPage.notice}</p>
            {requestedRoomType || isGroup ? (
              <p className="cr-request-summary__context">
                Contexto recibido: {isGroup ? "grupo" : requestedRoomType} · DEMO
              </p>
            ) : null}
            <dl>
              <div>
                <dt>Pago online</dt>
                <dd>No disponible</dd>
              </div>
              <div>
                <dt>Confirmación</dt>
                <dd>Siempre por el equipo</dd>
              </div>
              <div>
                <dt>Persistencia</dt>
                <dd>Pendiente</dd>
              </div>
            </dl>
          </aside>
        </div>
      </main>
    </PublicShell>
  );
}
