import type { Metadata } from "next";
import { Fraunces, Inter, Manrope } from "next/font/google";

import "@/styles/globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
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
    "Colección demostrativa de casas numeradas con identidad permanente dentro de El registro.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      className={`${fraunces.variable} ${inter.variable} ${manrope.variable}`}
      data-scroll-behavior="smooth"
      lang="es"
    >
      <body>{children}</body>
    </html>
  );
}
