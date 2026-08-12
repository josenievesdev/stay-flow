import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";

import "@/styles/globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Casa Raíz | El registro",
    template: "%s | Casa Raíz",
  },
  description:
    "Casa Raíz es una colección numerada: cada propiedad conserva para siempre su lugar en El Registro.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      className={`${fraunces.variable} ${inter.variable}`}
      data-scroll-behavior="smooth"
      lang="es"
    >
      <body>{children}</body>
    </html>
  );
}
