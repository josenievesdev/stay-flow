import type { ReactNode } from "react";
import type { Viewport } from "next";

export const viewport: Viewport = {
  themeColor: "#fff8f5",
};

export default function PublicLayout({ children }: { readonly children: ReactNode }) {
  return children;
}
