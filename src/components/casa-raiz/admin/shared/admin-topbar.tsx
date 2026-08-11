import Link from "next/link";

import { CasaRaizPropertySelector } from "@/components/casa-raiz/admin/shared/property-selector";
import { casaRaizAdminContent } from "@/mocks/casa-raiz/admin";

export function CasaRaizAdminTopbar() {
  return (
    <header className="cr-admin-topbar">
      <div className="cr-admin-topbar__inner">
        <div className="cr-admin-topbar__context">
          <p>El registro · Consola base</p>
          <strong>Casa Raíz 001</strong>
          <p>{casaRaizAdminContent.demoNotice}</p>
          <Link className="cr-button cr-button--text" href="/">
            Ver sitio público
          </Link>
        </div>
        <CasaRaizPropertySelector />
      </div>
    </header>
  );
}
