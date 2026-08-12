export type DataClassification = "confirmed" | "demo" | "provisional";

export type IconName =
  | "arrow-down"
  | "arrow-left"
  | "arrow-right"
  | "bed"
  | "bell"
  | "book"
  | "building"
  | "calendar"
  | "check"
  | "chevron-down"
  | "close"
  | "guests"
  | "home"
  | "image"
  | "inbox"
  | "info"
  | "menu"
  | "search"
  | "settings"
  | "spark"
  | "sun"
  | "tag"
  | "tool"
  | "users";

export interface ImageAsset {
  readonly id: string;
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  readonly objectPosition?: string;
  readonly classification: DataClassification;
}

export type PropertyStatus =
  | "detected"
  | "in_study"
  | "negotiating"
  | "in_renovation"
  | "open";

export interface PropertyLocation {
  readonly label: string;
  readonly city?: string;
  readonly country?: string;
  readonly district?: string;
}

export interface PropertyFact {
  readonly label: string;
  readonly value: string;
}

export interface Property {
  readonly id: string;
  readonly registryNumber: string;
  readonly slug: string;
  readonly publicName: string;
  readonly status: PropertyStatus;
  readonly location: PropertyLocation;
  readonly summary: string;
  readonly registryMeta: string;
  readonly active: boolean;
  readonly publishable: boolean;
  readonly registryImage?: ImageAsset;
  readonly images: readonly ImageAsset[];
  readonly facts: readonly PropertyFact[];
  readonly classification: DataClassification;
}

export type RoomType = "private" | "shared" | "suite";

export interface Bed {
  readonly id: string;
  readonly roomId: string;
  readonly label: string;
  readonly active: boolean;
  readonly classification: DataClassification;
}

export interface Room {
  readonly id: string;
  readonly propertyId: string;
  readonly publicName: string;
  readonly type: RoomType;
  readonly summary: string;
  readonly capacity: number | null;
  readonly bedCount: number | null;
  readonly availabilityLabel: string;
  readonly rateId: string;
  readonly active: boolean;
  readonly publishable: boolean;
  readonly image: ImageAsset;
  readonly classification: DataClassification;
}

export interface Rate {
  readonly id: string;
  readonly roomId: string;
  readonly amount: number;
  readonly currency: "EUR" | string;
  readonly unitLabel: string;
  readonly validFrom?: string;
  readonly validUntil?: string;
  readonly classification: DataClassification;
}

export type AvailabilityStatus = "available" | "blocked" | "limited" | "unavailable";

export interface AvailabilityEntry {
  readonly roomId: string;
  readonly date: string;
  readonly status: AvailabilityStatus;
  readonly classification: DataClassification;
}

export type StayRequestStatus = "closed" | "contacted" | "in_review" | "new";

export interface StayRequest {
  readonly id: string;
  readonly propertyId: string;
  readonly roomType?: RoomType;
  readonly guestId?: string;
  readonly checkIn: string;
  readonly checkOut: string;
  readonly guestCount: number;
  readonly status: StayRequestStatus;
  readonly createdAt: string;
  readonly classification: DataClassification;
}

export type ReservationStatus = "cancelled" | "confirmed" | "completed" | "pending";

export interface Reservation {
  readonly id: string;
  readonly propertyId: string;
  readonly roomId: string;
  readonly guestId: string;
  readonly checkIn: string;
  readonly checkOut: string;
  readonly status: ReservationStatus;
  readonly classification: DataClassification;
}

export interface Guest {
  readonly id: string;
  readonly fullName: string;
  readonly email?: string;
  readonly phone?: string;
  readonly classification: DataClassification;
}

export type TeamRole = "administrator" | "housekeeping" | "maintenance" | "reception";

export interface TeamMember {
  readonly id: string;
  readonly propertyIds: readonly string[];
  readonly displayName: string;
  readonly role: TeamRole;
  readonly active: boolean;
  readonly classification: DataClassification;
}
