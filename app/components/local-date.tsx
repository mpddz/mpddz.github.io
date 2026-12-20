"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/content/types";

// The site is statically exported, so "today" can only be known in the
// visitor's browser: their timezone and clock decide the date.
export function LocalDate({ locale }: { locale: Locale }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const update = () => setNow(new Date());
    update();

    // Re-check every minute so the date flips shortly after midnight.
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, []);

  if (!now) return null;

  const formatted = new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(now);

  return (
    <>
      <span className="header-sep" aria-hidden="true">
        ·
      </span>
      <time className="local-date">{formatted}</time>
    </>
  );
}
