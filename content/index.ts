import { en } from "./en";
import { id } from "./id";
import { isLocale, locales } from "./locales";
import type { Dictionary, Locale } from "./types";

export type { Dictionary, Locale, Note, Post } from "./types";
export { isLocale, locales };

const dictionaries: Record<Locale, Dictionary> = { en, id };

// Fail the build early when a slug exists in one language but not the other:
// the language switcher assumes every page has a counterpart in the other locale.
for (const section of ["notes", "posts"] as const) {
  const slugsByLocale = locales.map((locale) =>
    dictionaries[locale][section]
      .map((item) => item.slug)
      .join(","),
  );

  const [reference, ...others] = slugsByLocale;
  others.forEach((slugs, index) => {
    if (slugs !== reference) {
      throw new Error(
        `[content] "${section}" slugs differ between "${locales[0]}" and "${locales[index + 1]}":\n` +
          `  ${locales[0]}: ${reference}\n` +
          `  ${locales[index + 1]}: ${slugs}`,
      );
    }
  });
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
