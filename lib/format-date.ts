import type { Locale } from "@/content";

// Parse the ISO date as a local date. `new Date("2026-03-01")` is parsed as UTC
// midnight, which can shift to the previous month in negative-offset timezones.
export function formatDate(iso: string, locale: Locale): string {
  const [year, month, day] = iso.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  return new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-US", {
    month: "long",
    year: "numeric",
  }).format(date);
}
