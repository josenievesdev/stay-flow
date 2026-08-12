import type { Metadata } from "next";

import { StatusPill } from "@/components/casa-raiz/ui/status";
import { casaRaizAdminContent } from "@/mocks/casa-raiz/admin";

export const metadata: Metadata = {
  title: "Hoy · Consola",
  description: "Foundation administrativa de Casa Raíz basada en Pen.",
};

export default function AdminDashboardPage() {
  const { demoNotice, selectedProperty, todayLabel } = casaRaizAdminContent;

  return (
    <main className="cr-admin-page" id="main-content" tabIndex={-1}>
      <header className="cr-admin-page__heading">
        <div>
          <p>{todayLabel}</p>
          <h1>Hoy</h1>
        </div>
        <StatusPill tone="success">Foundation Pen</StatusPill>
      </header>
      <section className="cr-admin-foundation" aria-labelledby="cr-admin-foundation-title">
        <p>El Registro · {selectedProperty.registryNumber}</p>
        <h2 id="cr-admin-foundation-title">La consola está lista para recibir operación real.</h2>
        <p>{demoNotice}</p>
        <dl>
          <div>
            <dt>Propiedad</dt>
            <dd>{selectedProperty.name}</dd>
          </div>
          <div>
            <dt>Estado</dt>
            <dd>Foundation activa</dd>
          </div>
          <div>
            <dt>Datos operativos</dt>
            <dd>Pendientes</dd>
          </div>
        </dl>
      </section>
    </main>
  );
}
