"use client";

import { BookingDesktopPanel } from "@/components/booking/booking-desktop-panel";
import { BookingFlow } from "@/components/booking/booking-flow";
import { stitchMedia } from "@/mocks/media";
import type {
  BookingContent,
  BookingPanelDefaults,
  ContactContent,
  PropertyOption,
} from "@/types/public";

interface BookingDialogProps {
  readonly closeHref?: string;
  readonly content: BookingContent;
  readonly defaults?: BookingPanelDefaults;
  readonly idPrefix: string;
  readonly initialStep?: 1 | 2;
  readonly onClose?: () => void;
  readonly privacyHref: string;
  readonly properties: readonly PropertyOption[];
  readonly whatsapp: ContactContent["whatsapp"];
}

export function BookingDialog(props: BookingDialogProps) {
  return (
    <BookingDesktopPanel
      desktopImage={stitchMedia.communalHero}
      eager={!props.onClose}
      mobileImage={stitchMedia.bookingMobile}
    >
      <BookingFlow {...props} />
    </BookingDesktopPanel>
  );
}
