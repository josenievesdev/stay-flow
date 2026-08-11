import type { Metadata } from "next";

import { CasaRaizPublicShell } from "@/components/casa-raiz/public/public-shell";
import { ButtonLink } from "@/components/casa-raiz/ui/button";
import { SectionLabel } from "@/components/casa-raiz/ui/typography";
import { availabilityNotice } from "@/mocks/casa-raiz/availability";

export const metadata: Metadata = {
  title: "Solicitar una estancia",
  description: "Estado inicial del futuro flujo de solicitud directa de Casa Raíz.",
};

export default function StayRequestPage() {
  return (
    <CasaRaizPublicShell>
      <main className="cr-placeholder-page" id="main-content">
        <div className="cr-placeholder-page__inner">
          <SectionLabel>Solicitud de estancia · Fase 2</SectionLabel>
          <h1>La conversación directa está en preparación.</h1>
          <p>
            El formulario completo se incorporará cuando sus campos y canales estén confirmados.
            Esta foundation no guarda datos ni simula una reserva.
          </p>
          <p className="cr-placeholder-page__notice">{availabilityNotice}</p>
          <div className="cr-placeholder-page__actions">
            <ButtonLink href="/" variant="secondary">
              Volver a la colección
            </ButtonLink>
            <ButtonLink href="/contacto" variant="primary">
              Ir a contacto
            </ButtonLink>
          </div>
        </div>
      </main>
    </CasaRaizPublicShell>
  );
}
