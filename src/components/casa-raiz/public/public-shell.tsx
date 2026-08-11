import type { ReactNode } from "react";

import { CasaRaizPublicFooter } from "@/components/casa-raiz/public/public-footer";
import { CasaRaizPublicHeader } from "@/components/casa-raiz/public/public-header";

interface CasaRaizPublicShellProps {
  readonly children: ReactNode;
}

export function CasaRaizPublicShell({ children }: CasaRaizPublicShellProps) {
  return (
    <div className="cr-site" data-design-foundation="pen">
      <a className="cr-skip-link" href="#main-content">
        Saltar al contenido
      </a>
      <CasaRaizPublicHeader />
      {children}
      <CasaRaizPublicFooter />
    </div>
  );
}
