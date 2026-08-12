import type { ReactNode } from "react";

import { AdminSidebar } from "@/components/casa-raiz/admin/admin-sidebar";
import { AdminTopbar } from "@/components/casa-raiz/admin/admin-topbar";

interface AdminShellProps {
  readonly children: ReactNode;
}

export function AdminShell({ children }: AdminShellProps) {
  return (
    <div className="cr-admin-shell" data-design-foundation="pen" data-design-source="casa-raiz-product">
      <a className="cr-skip-link" href="#main-content">
        Saltar al contenido
      </a>
      <AdminSidebar />
      <div className="cr-admin-main">
        <AdminTopbar />
        {children}
      </div>
    </div>
  );
}
