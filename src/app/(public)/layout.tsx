import type { ReactNode } from "react";
import type { Viewport } from "next";

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#f2eee6",
};

export default function PublicLayout({ children }: { readonly children: ReactNode }) {
  return children;
}
