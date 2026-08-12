import type { ReactNode } from "react";

import { PublicFooter } from "@/components/casa-raiz/public/public-footer";
import { PublicHeader } from "@/components/casa-raiz/public/public-header";

interface PublicShellProps {
  readonly children: ReactNode;
  readonly headerVariant?: "overlay" | "solid";
  readonly showFooter?: boolean;
}

export function PublicShell({
  children,
  headerVariant = "solid",
  showFooter = true,
}: PublicShellProps) {
  return (
    <div className="cr-site" data-design-foundation="pen" data-design-source="casa-raiz-product">
      <a className="cr-skip-link" href="#main-content">
        Saltar al contenido
      </a>
      <PublicHeader variant={headerVariant} />
      {children}
      {showFooter ? <PublicFooter /> : null}
    </div>
  );
}
