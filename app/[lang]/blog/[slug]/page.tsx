import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, locales } from "@/content";
import { formatDate } from "@/lib/format-date";
import { absoluteUrl } from "@/site.config";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    getDictionary(lang).posts.map((post) => ({ lang, slug: post.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};

  const post = getDictionary(lang).posts.find((item) => item.slug === slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.summary,
    alternates: {
      canonical: absoluteUrl(`/${lang}/blog/${slug}/`),
      languages: {
        en: absoluteUrl(`/en/blog/${slug}/`),
        id: absoluteUrl(`/id/blog/${slug}/`),
      },
    },
    openGraph: {
      title: post.title,
      description: post.summary,
      type: "article",
      publishedTime: post.date,
      url: absoluteUrl(`/${lang}/blog/${slug}/`),
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const post = dict.posts.find((item) => item.slug === slug);
  if (!post) notFound();

  return (
    <article className="prose">
      <Link href={`/${lang}`} className="back">
        {dict.back}
      </Link>
      <h1>{post.title}</h1>
      <p className="date">
        <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
      </p>
      {post.paragraphs.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </article>
  );
}
