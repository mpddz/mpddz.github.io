"use client";

import { Fragment } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales } from "@/content/locales";

export function LanguageSwitcher({ current }: { current: string }) {
  const pathname = usePathname();
  const rest = pathname.split("/").slice(2).join("/");

  return (
    <span className="lang-switch" role="group" aria-label="Language">
      {locales.map((locale, index) => (
        <Fragment key={locale}>
          {index > 0 && <span aria-hidden="true">/</span>}
          {locale === current ? (
            <span
              className="current"
              aria-current="true"
              lang={locale}
            >
              {locale}
            </span>
          ) : (
            <Link
              href={`/${locale}${rest ? `/${rest}` : ""}`}
              hrefLang={locale}
              lang={locale}
            >
              {locale}
            </Link>
          )}
        </Fragment>
      ))}
    </span>
  );
}
