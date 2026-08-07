import type { IconName, ImageAsset, LinkItem } from "@/types/content";

export interface CompanyBrand {
  readonly name: string;
  readonly descriptor: string;
  readonly provisionalLabel: string;
}

export interface HomeContent {
  readonly hero: {
    readonly kicker: string;
    readonly title: string;
    readonly description: string;
    readonly image: ImageAsset;
    readonly primaryCtaLabel: string;
    readonly secondaryCtaLabel: string;
  };
  readonly collection: {
    readonly statement: string;
    readonly indicators: readonly {
      readonly id: string;
      readonly icon: IconName;
      readonly label: string;
    }[];
  };
  readonly finalBooking: {
    readonly title: string;
    readonly description: string;
    readonly primaryLabel: string;
    readonly secondaryLabel: string;
  };
}

export type UmbralRoomId = "shared-room" | "private-room" | "superior-room";

export interface UmbralImageAsset extends ImageAsset {
  readonly blurDataURL?: string;
  readonly objectPosition?: string;
}

export interface UmbralRoomContent {
  readonly code: string;
  readonly id: UmbralRoomId;
  readonly image: UmbralImageAsset;
  readonly name: string;
  readonly tariffLabel: string;
}

export interface UmbralHomeContent {
  readonly brand: CompanyBrand;
  readonly navigation: readonly LinkItem[];
  readonly footerNavigation: readonly LinkItem[];
  readonly hero: {
    readonly status: string;
    readonly titleLines: readonly [string, string];
    readonly description: string;
    readonly image: UmbralImageAsset;
  };
  readonly introduction: {
    readonly label: string;
    readonly statement: string;
    readonly facts: readonly {
      readonly label: string;
      readonly value: string;
    }[];
  };
  readonly property: {
    readonly label: string;
    readonly status: string;
    readonly name: string;
    readonly description: string;
    readonly href: string;
    readonly facts: readonly {
      readonly label: string;
      readonly value: string;
    }[];
    readonly images: readonly [UmbralImageAsset, UmbralImageAsset, UmbralImageAsset];
  };
  readonly rooms: readonly [UmbralRoomContent, UmbralRoomContent, UmbralRoomContent];
  readonly experience: {
    readonly statement: string;
    readonly image: UmbralImageAsset;
  };
  readonly collection: {
    readonly label: string;
    readonly title: string;
    readonly description: string;
    readonly active: {
      readonly sequence: string;
      readonly status: string;
      readonly name: string;
      readonly location: string;
      readonly href: string;
      readonly image: UmbralImageAsset;
    };
    readonly future: readonly {
      readonly sequence: string;
      readonly status: string;
      readonly name: string;
      readonly location: string;
    }[];
  };
  readonly closing: {
    readonly title: string;
    readonly bookingLabel: string;
    readonly whatsappLabel: string;
  };
  readonly booking: {
    readonly monthLabel: string;
    readonly days: readonly number[];
    readonly defaultGuests: number;
    readonly minimumGuests: number;
    readonly maximumGuests: number;
    readonly propertyLabel: string;
    readonly tariffLabel: string;
  };
  readonly footer: {
    readonly disclaimer: string;
  };
  readonly menuImage: UmbralImageAsset;
  readonly whatsappMessage: string;
}

export interface ActivePropertySummary {
  readonly name: string;
  readonly slug: string;
  readonly statusLabel: string;
  readonly locationLabel: string;
  readonly description: string;
  readonly tariffLabel: string;
  readonly featuresLabel: string;
  readonly image: ImageAsset;
}

export interface FeaturedRoomContent {
  readonly id: string;
  readonly name: string;
  readonly tariffLabel: string;
  readonly featuresLabel: string;
  readonly desktopImage: ImageAsset;
  readonly mobileImage: ImageAsset;
}

export interface LocalExperienceContent {
  readonly label: string;
  readonly title: string;
  readonly description: string;
  readonly linkLabel: string;
  readonly image: ImageAsset;
}

export interface CompanyContent {
  readonly brand: CompanyBrand;
  readonly navigation: readonly LinkItem[];
  readonly bookingCta: LinkItem;
  readonly hero: {
    readonly kicker: string;
    readonly title: string;
    readonly description: string;
    readonly image: ImageAsset;
    readonly imageLabel: string;
    readonly primaryCtaLabel: string;
    readonly exploreLabel: string;
  };
  readonly identity: {
    readonly title: string;
    readonly indicators: readonly {
      readonly id: string;
      readonly label: string;
    }[];
  };
  readonly homeProperties: {
    readonly title: string;
    readonly statusLabel: string;
    readonly exploreLabel: string;
    readonly provisionalLabel: string;
  };
  readonly manifesto: {
    readonly lead: string;
    readonly supporting: string;
    readonly image: ImageAsset;
    readonly imageCaption: string;
  };
  readonly collection: {
    readonly label: string;
    readonly title: string;
    readonly introduction: string;
    readonly activeLabel: string;
    readonly propertyLinkLabel: string;
    readonly bookingLinkLabel: string;
    readonly upcoming: {
      readonly sequence: string;
      readonly status: string;
      readonly title: string;
      readonly description: string;
      readonly note: string;
    };
  };
  readonly founder: {
    readonly chapterLabel: string;
    readonly title: string;
    readonly paragraphs: readonly string[];
    readonly facts: readonly { readonly label: string; readonly value: string }[];
    readonly linkLabel: string;
  };
  readonly philosophy: {
    readonly label: string;
    readonly title: string;
    readonly introduction: string;
    readonly image: ImageAsset;
    readonly principles: readonly {
      readonly id: string;
      readonly title: string;
      readonly description: string;
    }[];
  };
  readonly directBooking: {
    readonly label: string;
    readonly title: string;
    readonly description: string;
    readonly benefits: readonly {
      readonly id: string;
      readonly title: string;
      readonly description: string;
      readonly icon: IconName;
    }[];
    readonly cta: LinkItem;
  };
  readonly footer: {
    readonly statement: string;
    readonly contactLabel: string;
    readonly groups: readonly {
      readonly id: string;
      readonly title: string;
      readonly links: readonly LinkItem[];
    }[];
    readonly legal: string;
    readonly demoNotice: string;
  };
  readonly photographyNotice: string;
}

export interface RoomContent {
  readonly id: string;
  readonly name: string;
  readonly category: string;
  readonly description: string;
  readonly image: ImageAsset;
  readonly capacity: string;
  readonly bedType: string;
  readonly priceFrom: number | null;
  readonly features: readonly string[];
}

export interface PropertyContent {
  readonly id: string;
  readonly slug: string;
  readonly sequence: string;
  readonly status: "active";
  readonly statusLabel: string;
  readonly name: string;
  readonly locationLabel: string;
  readonly signature: string;
  readonly summary: string;
  readonly cardImage: ImageAsset;
  readonly hero: {
    readonly kicker: string;
    readonly title: string;
    readonly description: string;
    readonly image: ImageAsset;
    readonly backLabel: string;
  };
  readonly introduction: {
    readonly label: string;
    readonly title: string;
    readonly description: string;
    readonly paragraphs: readonly string[];
    readonly image: ImageAsset;
    readonly imageCaption: string;
    readonly facts: readonly { readonly label: string; readonly value: string }[];
  };
  readonly roomsSection: {
    readonly label: string;
    readonly title: string;
    readonly description: string;
  };
  readonly rooms: readonly RoomContent[];
  readonly pricing: {
    readonly currency: string;
    readonly locale: string;
    readonly fromLabel: string;
    readonly perNightLabel: string;
    readonly provisionalLabel: string;
  };
  readonly amenitiesSection: {
    readonly label: string;
    readonly title: string;
    readonly description: string;
  };
  readonly amenities: readonly {
    readonly id: string;
    readonly name: string;
    readonly description: string;
    readonly icon: IconName;
  }[];
  readonly experience: {
    readonly label: string;
    readonly title: string;
    readonly description: string;
    readonly quote: string;
    readonly image: ImageAsset;
    readonly highlights: readonly string[];
  };
  readonly gallery: {
    readonly label: string;
    readonly title: string;
    readonly description: string;
    readonly images: readonly (ImageAsset & { readonly id: string })[];
  };
  readonly location: {
    readonly label: string;
    readonly title: string;
    readonly description: string;
    readonly address: string;
    readonly details: readonly { readonly label: string; readonly value: string }[];
    readonly mapLabel: string;
    readonly mapNote: string;
  };
}

export interface PropertyOption {
  readonly value: string;
  readonly label: string;
}

export interface BookingPanelDefaults {
  readonly checkIn?: string;
  readonly checkOut?: string;
  readonly guests?: string;
  readonly property?: string;
  readonly roomType?: string;
}

export interface InquiryData {
  readonly property: string;
  readonly checkIn: string;
  readonly checkOut: string;
  readonly guests: number;
  readonly roomType: string;
  readonly name: string;
  readonly phone: string;
  readonly email: string;
  readonly message: string;
  readonly acceptsPrivacy: boolean;
}

export type InquiryField = keyof InquiryData;
export type InquiryErrors = Partial<Record<InquiryField, string>>;

export interface BookingContent {
  readonly hero: {
    readonly label: string;
    readonly title: string;
    readonly description: string;
  };
  readonly panel: {
    readonly title: string;
    readonly description: string;
    readonly propertyLabel: string;
    readonly checkInLabel: string;
    readonly checkOutLabel: string;
    readonly guestsLabel: string;
    readonly submitLabel: string;
    readonly continueLabel: string;
  };
  readonly form: {
    readonly title: string;
    readonly description: string;
    readonly propertyLabel: string;
    readonly checkInLabel: string;
    readonly checkOutLabel: string;
    readonly guestsLabel: string;
    readonly roomTypeLabel: string;
    readonly nameLabel: string;
    readonly phoneLabel: string;
    readonly emailLabel: string;
    readonly messageLabel: string;
    readonly privacyLabel: string;
    readonly submitLabel: string;
    readonly loadingLabel: string;
    readonly requiredNote: string;
    readonly demoNotice: string;
    readonly errorSummary: string;
    readonly roomTypeOptions: readonly PropertyOption[];
    readonly guestOptions: readonly PropertyOption[];
  };
}

export interface ContactContent {
  readonly hero: {
    readonly label: string;
    readonly title: string;
    readonly description: string;
  };
  readonly channels: readonly {
    readonly id: string;
    readonly label: string;
    readonly value: string;
    readonly href: string;
    readonly icon: IconName;
    readonly provisional: boolean;
  }[];
  readonly responseNote: string;
  readonly privacyHref: string;
  readonly whatsapp: {
    readonly phoneE164: string;
    readonly isProvisional: boolean;
    readonly productionWarning: string;
  };
}
