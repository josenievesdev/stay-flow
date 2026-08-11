import type { ReactNode } from "react";

import { LegacyPublicLayout } from "@/components/public/legacy-public-layout";

export default function ContactLayout({ children }: { readonly children: ReactNode }) {
  return <LegacyPublicLayout>{children}</LegacyPublicLayout>;
}
