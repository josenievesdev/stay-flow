import type { ReactNode } from "react";

import { CasaRaizAdminShell } from "@/components/casa-raiz/admin/shared/admin-shell";

export default function AdminLayout({ children }: { readonly children: ReactNode }) {
  return <CasaRaizAdminShell>{children}</CasaRaizAdminShell>;
}
