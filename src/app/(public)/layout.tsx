import type { ReactNode } from "react";
import type { Viewport } from "next";
import { Noto_Serif } from "next/font/google";

import { PublicChrome } from "@/components/public/public-chrome";
import { PublicFooter } from "@/components/public/public-footer";
import { bookingContent } from "@/mocks/booking";
import { companyContent } from "@/mocks/company";
import { contactContent } from "@/mocks/contact";
import { propertyOptions } from "@/mocks/properties";

const notoSerif = Noto_Serif({
  variable: "--font-noto-serif",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#fff8f5",
};

export default function PublicLayout({ children }: { readonly children: ReactNode }) {
  return (
    <div className={notoSerif.variable}>
      <PublicChrome
        booking={bookingContent}
        bookingCta={companyContent.bookingCta}
        brand={companyContent.brand}
        contact={contactContent}
        footer={
          <PublicFooter
            brand={companyContent.brand}
            contact={contactContent}
            content={companyContent.footer}
          />
        }
        navigation={companyContent.navigation}
        properties={propertyOptions}
      >
        {children}
      </PublicChrome>
    </div>
  );
}
