export type CountdownStatus =
  | "unconfigured"
  | "invalid"
  | "counting"
  | "completed";

export interface CountdownValues {
  readonly days: string;
  readonly hours: string;
  readonly minutes: string;
  readonly seconds: string;
}

export interface CountdownSnapshot {
  readonly status: CountdownStatus;
  readonly values: CountdownValues;
  readonly remainingMilliseconds: number;
}

export const NEUTRAL_COUNTDOWN_VALUES: CountdownValues = {
  days: "--",
  hours: "--",
  minutes: "--",
  seconds: "--",
};

export const ZERO_COUNTDOWN_VALUES: CountdownValues = {
  days: "00",
  hours: "00",
  minutes: "00",
  seconds: "00",
};

const OFFSET_ISO_TIMESTAMP_REGEX =
  /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d+)?(?:Z|([+-])(\d{2}):(\d{2}))$/;

/**
 * Parses an unambiguous ISO 8601 timestamp with an explicit UTC/IST offset
 * (e.g. "2026-02-26T08:00:00+05:30"). Returns null for invalid dates or
 * timezone-less timestamps so visitor local timezones never skew the target.
 */
export function parseWeddingTimestamp(
  weddingDateTime: string | null | undefined
): {
  readonly kind: "unconfigured" | "valid" | "invalid";
  readonly timestampMs: number | null;
} {
  if (weddingDateTime === null || weddingDateTime === undefined) {
    return { kind: "unconfigured", timestampMs: null };
  }

  const trimmed = weddingDateTime.trim();
  if (trimmed.length === 0) {
    return { kind: "unconfigured", timestampMs: null };
  }

  const match = OFFSET_ISO_TIMESTAMP_REGEX.exec(trimmed);
  if (!match) {
    return { kind: "invalid", timestampMs: null };
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const hour = Number(match[4]);
  const minute = Number(match[5]);
  const second = Number(match[6]);
  const offsetHour = match[8] ? Number(match[8]) : 0;
  const offsetMinute = match[9] ? Number(match[9]) : 0;

  if (
    month < 1 ||
    month > 12 ||
    day < 1 ||
    day > 31 ||
    hour > 23 ||
    minute > 59 ||
    second > 59 ||
    offsetHour > 23 ||
    offsetMinute > 59
  ) {
    return { kind: "invalid", timestampMs: null };
  }

  // Validate real calendar day (rejects e.g. Feb 30 or Apr 31)
  const calendarCheck = new Date(Date.UTC(year, month - 1, day));
  if (
    calendarCheck.getUTCFullYear() !== year ||
    calendarCheck.getUTCMonth() !== month - 1 ||
    calendarCheck.getUTCDate() !== day
  ) {
    return { kind: "invalid", timestampMs: null };
  }

  const parsedMs = Date.parse(trimmed);
  if (!Number.isFinite(parsedMs)) {
    return { kind: "invalid", timestampMs: null };
  }

  return { kind: "valid", timestampMs: parsedMs };
}

export function computeCountdownSnapshot(
  targetTimestampMs: number,
  nowMs: number
): CountdownSnapshot {
  if (!Number.isFinite(targetTimestampMs) || !Number.isFinite(nowMs)) {
    return {
      status: "invalid",
      values: NEUTRAL_COUNTDOWN_VALUES,
      remainingMilliseconds: 0,
    };
  }

  const remainingMilliseconds = Math.max(0, targetTimestampMs - nowMs);
  if (remainingMilliseconds <= 0) {
    return {
      status: "completed",
      values: ZERO_COUNTDOWN_VALUES,
      remainingMilliseconds: 0,
    };
  }

  const totalSeconds = Math.floor(remainingMilliseconds / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    status: "counting",
    remainingMilliseconds,
    values: {
      days: String(days).padStart(2, "0"),
      hours: String(hours).padStart(2, "0"),
      minutes: String(minutes).padStart(2, "0"),
      seconds: String(seconds).padStart(2, "0"),
    },
  };
}

export function getInitialCountdownSnapshot(
  weddingDateTime: string | null | undefined
): CountdownSnapshot {
  const parsed = parseWeddingTimestamp(weddingDateTime);

  if (parsed.kind === "unconfigured") {
    return {
      status: "unconfigured",
      values: NEUTRAL_COUNTDOWN_VALUES,
      remainingMilliseconds: 0,
    };
  }

  if (parsed.kind === "invalid" || parsed.timestampMs === null) {
    return {
      status: "invalid",
      values: NEUTRAL_COUNTDOWN_VALUES,
      remainingMilliseconds: 0,
    };
  }

  // Deterministic SSR/initial hydration placeholder before client mount reads Date.now()
  return {
    status: "counting",
    values: NEUTRAL_COUNTDOWN_VALUES,
    remainingMilliseconds: 0,
  };
}

export interface FormattedWeddingDateLabels {
  readonly dateDisplay: string;
  readonly shortDateDisplay: string;
}

/**
 * Formats an unambiguous ISO 8601 wedding timestamp into display strings using
 * Indian Standard Time (Asia/Kolkata) so Ceremony Schedule dates stay synced.
 */
export function formatWeddingDateLabels(
  weddingDateTime: string | null | undefined,
  timeZone: string = "Asia/Kolkata"
): FormattedWeddingDateLabels {
  const parsed = parseWeddingTimestamp(weddingDateTime);
  if (parsed.kind !== "valid" || parsed.timestampMs === null) {
    return {
      dateDisplay: "Date To Be Announced",
      shortDateDisplay: "DATE TO BE ANNOUNCED",
    };
  }

  const instant = new Date(parsed.timestampMs);
  const longDisplay = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(instant);

  const shortParts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).formatToParts(instant);

  const part = (type: Intl.DateTimeFormatPartTypes) =>
    shortParts.find((item) => item.type === type)?.value ?? "";

  const shortDisplay = `${part("weekday").toUpperCase()}, ${part("day")} ${part("month").toUpperCase()} ${part("year")}`;

  return {
    dateDisplay: longDisplay,
    shortDateDisplay: shortDisplay,
  };
}
