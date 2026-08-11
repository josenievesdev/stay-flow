import type { ImageAsset } from "@/types/content";

export type DataClassification = "confirmed" | "demo" | "provisional";

export type PropertyStatus =
  | "detected"
  | "in_study"
  | "negotiating"
  | "in_renovation"
  | "open";

export interface PropertyLocation {
  readonly city?: string;
  readonly country?: string;
  readonly district?: string;
  readonly label: string;
}

export interface PropertyImage extends ImageAsset {
  readonly id: string;
  readonly classification: DataClassification;
  readonly objectPosition?: string;
}

export interface Property {
  readonly id: string;
  readonly registryNumber: string;
  readonly slug: string;
  readonly publicName: string;
  readonly status: PropertyStatus;
  readonly location: PropertyLocation;
  readonly summary: string;
  readonly active: boolean;
  readonly publishable: boolean;
  readonly images: readonly PropertyImage[];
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
  readonly active: boolean;
  readonly publishable: boolean;
  readonly image: PropertyImage;
  readonly classification: DataClassification;
}

export interface Rate {
  readonly id: string;
  readonly roomId: string;
  readonly amount: number;
  readonly currency: string;
  readonly validFrom?: string;
  readonly validUntil?: string;
  readonly classification: DataClassification;
}

export type AvailabilityStatus = "available" | "blocked" | "limited" | "unavailable";

export interface RoomAvailability {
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
