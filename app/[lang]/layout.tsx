import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary, isLocale, locales } from "@/content";
import { absoluteUrl, site } from "@/site.config";
import { LanguageSwitcher } from "../components/language-switcher";
import { LocalDate } from "../components/local-date";
import "../globals.css";

// This is the root layout: every route lives under /[lang], so <html> and
// <body> are rendered here with the locale-specific `lang` attribute.
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};

  return {
    metadataBase: new URL(site.url),
    title: {
      default: site.name,
      template: `%s · ${site.name}`,
    },
    description: getDictionary(lang).metaDescription,
    alternates: {
      canonical: absoluteUrl(`/${lang}/`),
      languages: { en: absoluteUrl("/en/"), id: absoluteUrl("/id/") },
    },
    openGraph: {
      title: site.name,
      description: getDictionary(lang).metaDescription,
      url: absoluteUrl(`/${lang}/`),
      siteName: site.name,
      locale: lang === "id" ? "id_ID" : "en_US",
      type: "website",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!isLocale(lang)) {
    return (
      <html lang="en">
        <body>
          <p>
            Page not found. <Link href="/en">Go home</Link>
          </p>
        </body>
      </html>
    );
  }

  const dict = getDictionary(lang);

  return (
    <html lang={lang} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <header className="site-header">
          <Link href={`/${lang}`} className="handle">
            @{site.handle}
          </Link>
          <div className="header-right">
            <LocalDate locale={lang} />
            <LanguageSwitcher current={lang} />
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          © {new Date().getFullYear()} {site.name} · {dict.footer}
        </footer>
      </body>
    </html>
  );
}
