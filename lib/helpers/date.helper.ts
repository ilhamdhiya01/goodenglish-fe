const FMT = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

const FMT_DATE = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

export const formatDateTime = (iso: string) => FMT.format(new Date(iso));
export const formatDate = (iso: string) => FMT_DATE.format(new Date(iso));

export type DayPart = "pagi" | "siang" | "sore" | "malam";

/** pagi … malam for the hour of the day. */
export const dayPart = (h: number): DayPart =>
  h < 11 ? "pagi" : h < 15 ? "siang" : h < 18 ? "sore" : "malam";
