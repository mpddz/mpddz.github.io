import type { MetadataRoute } from "next";
import { getDictionary, locales } from "@/content";
import { absoluteUrl } from "@/site.config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((lang) => {
    const dict = getDictionary(lang);

    return [
      {
        url: absoluteUrl(`/${lang}/`),
        changeFrequency: "monthly",
        priority: 1,
      },
      ...dict.notes.map((note) => ({
        url: absoluteUrl(`/${lang}/notes/${note.slug}/`),
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
      ...dict.posts.map((post) => ({
        url: absoluteUrl(`/${lang}/blog/${post.slug}/`),
        lastModified: post.date,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
    ];
  });
}
