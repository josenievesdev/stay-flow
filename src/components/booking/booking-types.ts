import type { InquiryData } from "@/types/public";

export interface BookingDraft {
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

export type BookingTextField = Exclude<
  keyof BookingDraft,
  "acceptsPrivacy" | "guests"
>;

export const stepOneFields = [
  "property",
  "checkIn",
  "checkOut",
  "guests",
  "roomType",
] as const satisfies readonly (keyof InquiryData)[];

export const stepTwoFields = [
  "name",
  "phone",
  "email",
  "message",
  "acceptsPrivacy",
] as const satisfies readonly (keyof InquiryData)[];
