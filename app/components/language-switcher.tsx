"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales } from "@/content/locales";

export function LanguageSwitcher({ current }: { current: string }) {
  const pathname = usePathname();
  const rest = pathname.split("/").slice(2).join("/");

  return (
    <span className="lang-switch" role="group" aria-label="Language">
      {locales.map((locale) =>
        locale === current ? (
          <span
            key={locale}
            className="current"
            aria-current="true"
            lang={locale}
          >
            {locale.toUpperCase()}
          </span>
        ) : (
          <Link
            key={locale}
            href={`/${locale}${rest ? `/${rest}` : ""}`}
            hrefLang={locale}
            lang={locale}
          >
            {locale.toUpperCase()}
          </Link>
        ),
      )}
    </span>
  );
}
