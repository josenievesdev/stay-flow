import type { ReactNode } from "react";

import { PublicChrome } from "@/components/public/public-chrome";
import { PublicFooter } from "@/components/public/public-footer";
import { bookingContent } from "@/mocks/booking";
import { companyContent } from "@/mocks/company";
import { contactContent } from "@/mocks/contact";
import { propertyOptions } from "@/mocks/properties";

export default function PublicLayout({ children }: { readonly children: ReactNode }) {
  return (
    <PublicChrome
      booking={bookingContent}
      company={companyContent}
      footer={
        <PublicFooter
          brand={companyContent.brand}
          contact={contactContent}
          content={companyContent.footer}
        />
      }
      properties={propertyOptions}
    >
      {children}
    </PublicChrome>
  );
}
