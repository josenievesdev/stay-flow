import type { ReactNode } from "react";

import { CasaRaizAdminSidebar } from "@/components/casa-raiz/admin/shared/admin-sidebar";
import { CasaRaizAdminTopbar } from "@/components/casa-raiz/admin/shared/admin-topbar";

interface CasaRaizAdminShellProps {
  readonly children: ReactNode;
}

export function CasaRaizAdminShell({ children }: CasaRaizAdminShellProps) {
  return (
    <div className="cr-admin-shell" data-design-foundation="pen">
      <CasaRaizAdminSidebar />
      <div className="cr-admin-content">
        <CasaRaizAdminTopbar />
        {children}
      </div>
    </div>
  );
}
