import type { Locale } from "./types";

export const locales: Locale[] = ["en", "id"];

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}
