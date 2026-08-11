import type { ReactNode } from "react";

import { LegacyPublicLayout } from "@/components/public/legacy-public-layout";

export default function BookingLayout({ children }: { readonly children: ReactNode }) {
  return <LegacyPublicLayout>{children}</LegacyPublicLayout>;
}
