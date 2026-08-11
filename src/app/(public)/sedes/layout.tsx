import type { ReactNode } from "react";

import { LegacyPublicLayout } from "@/components/public/legacy-public-layout";

export default function SedesLayout({ children }: { readonly children: ReactNode }) {
  return <LegacyPublicLayout>{children}</LegacyPublicLayout>;
}
