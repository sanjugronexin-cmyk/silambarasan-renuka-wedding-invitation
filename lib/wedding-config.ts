import { formatWeddingDateLabels } from "@/lib/countdown";

export interface ParentInfo {
  readonly label: string;
  readonly relationText: string;
  readonly parents: string;
}

export interface CeremonyItem {
  readonly id: "muhurtham" | "kalyanam" | "lunch";
  readonly title: string;
  readonly dateDisplay: string;
  readonly shortDateDisplay: string;
  readonly timeDisplay: string;
}

export interface VenueConfig {
  readonly heading: string;
  readonly name: string;
  readonly addressLines: readonly string[];
  readonly fullAddress: string;
  readonly directionsLabel: string;
  readonly directionsUrl: string;
}

export interface WeddingConfig {
  readonly eventTitle: string;
  readonly subtitle: string;
  readonly timeZone: "Asia/Kolkata";
  /**
   * Confirmed wedding date and time as an ISO 8601 string with explicit IST offset
   * (for example: "2026-12-31T00:00:00+05:30").
   * Exact ceremony start countdown time remains configurable from this single field.
   */
  readonly weddingDateTime: string | null;
  readonly bride: ParentInfo;
  readonly groom: ParentInfo;
  readonly scheduleIntro: string;
  readonly ceremonies: readonly CeremonyItem[];
  readonly galleryIntro: string;
  readonly venue: VenueConfig;
  readonly closingMessage: string;
  readonly closingSignature: string;
}

const WEDDING_TIME_ZONE = "Asia/Kolkata" as const;
const CONFIRMED_WEDDING_DATE_TIME: string | null = "2027-01-28T00:00:00+05:30";
const DERIVED_WEDDING_DATE = formatWeddingDateLabels(
  CONFIRMED_WEDDING_DATE_TIME,
  WEDDING_TIME_ZONE
);

export const weddingConfig: WeddingConfig = {
  eventTitle: "A Sacred Union",
  subtitle: "The Wedding Celebration",
  timeZone: WEDDING_TIME_ZONE,
  weddingDateTime: CONFIRMED_WEDDING_DATE_TIME,
  bride: {
    label: "The Bride",
    relationText: "Daughter of",
    parents: "Mr. Srinivasan & Mrs. Meenakshi",
  },
  groom: {
    label: "The Groom",
    relationText: "Son of",
    parents: "Mr. Ramesh Kumar & Mrs. Lalitha",
  },
  scheduleIntro:
    "Join us as we celebrate this special journey with traditional rituals, cherished customs, and joyful moments.",
  ceremonies: [
    {
      id: "muhurtham",
      title: "Muhurtham",
      dateDisplay: DERIVED_WEDDING_DATE.dateDisplay,
      shortDateDisplay: DERIVED_WEDDING_DATE.shortDateDisplay,
      timeDisplay: "6:30 AM – 8:00 AM",
    },
    {
      id: "kalyanam",
      title: "Kalyana Mahotsavam",
      dateDisplay: DERIVED_WEDDING_DATE.dateDisplay,
      shortDateDisplay: DERIVED_WEDDING_DATE.shortDateDisplay,
      timeDisplay: "8:00 AM – 10:00 AM",
    },
    {
      id: "lunch",
      title: "Reception & Lunch",
      dateDisplay: DERIVED_WEDDING_DATE.dateDisplay,
      shortDateDisplay: DERIVED_WEDDING_DATE.shortDateDisplay,
      timeDisplay: "12:00 PM onwards",
    },
  ],
  galleryIntro: "A collection of our precious moments leading to the big day.",
  venue: {
    heading: "Where We Celebrate",
    name: "Regency Manahal",
    addressLines: ["Ground Floor", "Marakkanam - 604303"],
    fullAddress: "Regency Manahal, Ground Floor, Marakkanam - 604303",
    directionsLabel: "Get Directions",
    directionsUrl: "https://share.google/yAWNfnHElJZy8D80x",
  },
  closingMessage:
    "Thank you for being a part of our special day. Your love, blessings, and presence will make our celebration truly memorable.",
  closingSignature: "With Love",
};
