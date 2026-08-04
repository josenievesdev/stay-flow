import Image from "next/image";
import type { ReactNode } from "react";

import { BookingMobileSheet } from "@/components/booking/booking-mobile-sheet";
import type { ImageAsset } from "@/types/content";

interface BookingDesktopPanelProps {
  readonly children: ReactNode;
  readonly desktopImage: ImageAsset;
  readonly eager?: boolean;
  readonly mobileImage: ImageAsset;
}

export function BookingDesktopPanel({
  children,
  desktopImage,
  eager = false,
  mobileImage,
}: BookingDesktopPanelProps) {
  return (
    <div className="booking-experience">
      <div className="booking-experience-media">
        <Image
          alt={desktopImage.alt}
          className="booking-image booking-image-desktop"
          fetchPriority={eager ? "high" : undefined}
          fill
          loading={eager ? "eager" : "lazy"}
          sizes="(min-width: 1024px) 65vw, 1px"
          src={desktopImage.src}
        />
        <Image
          alt={mobileImage.alt}
          className="booking-image booking-image-mobile"
          fetchPriority={eager ? "high" : undefined}
          fill
          loading={eager ? "eager" : "lazy"}
          sizes="(max-width: 1023px) 100vw, 1px"
          src={mobileImage.src}
        />
        <div aria-hidden="true" className="booking-image-overlay" />
        <div className="booking-image-note">
          <h2>Planea tu estancia</h2>
          <p>Selecciona tus fechas y la opción que mejor se adapte a tu viaje.</p>
        </div>
      </div>
      <BookingMobileSheet>{children}</BookingMobileSheet>
    </div>
  );
}
