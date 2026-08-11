import type { Metadata } from "next";

import { ButtonLink } from "@/components/casa-raiz/ui/button";
import { EmptyState } from "@/components/casa-raiz/ui/layout";
import { SectionLabel } from "@/components/casa-raiz/ui/typography";

export const metadata: Metadata = {
  title: "Panel administrativo",
  description: "Dashboard operativo provisional de Casa Raíz.",
};

export default function AdminDashboardPage() {
  return (
    <main className="cr-admin-page" id="main-content">
      <div className="cr-admin-page__inner">
        <header className="cr-admin-page__header">
          <SectionLabel>Operación</SectionLabel>
          <h1>Hoy</h1>
          <p>
            La estructura de navegación y selección de propiedad ya pertenece a Pen. Los datos
            operativos y las vistas A1–A5 se incorporarán en la fase siguiente.
          </p>
        </header>
        <EmptyState
          action={
            <ButtonLink href="/" variant="secondary">
              Volver a la colección
            </ButtonLink>
          }
          description="No se muestran llegadas, ocupación ni solicitudes inventadas. Esta foundation valida únicamente el shell administrativo."
          title="La operación comienza en Fase 2"
        />
      </div>
    </main>
  );
}
