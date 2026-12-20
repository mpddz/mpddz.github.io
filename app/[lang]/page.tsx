import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/content";
import { formatDate } from "@/lib/format-date";
import { site } from "@/site.config";

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const dict = getDictionary(lang);

  return (
    <article>
      <div className="bio">
        {dict.bio.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <section>
        <h2>{dict.notesHeading}</h2>
        <ul className="link-list">
          {dict.notes.map((note) => (
            <li key={note.slug}>
              <Link href={`/${lang}/notes/${note.slug}`}>{note.title}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>{dict.blogHeading}</h2>
        <ul className="link-list">
          {dict.posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/${lang}/blog/${post.slug}`}>{post.title}</Link>
              <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
            </li>
          ))}
        </ul>
      </section>

      <nav className="socials" aria-label="Social links">
        {site.socials.map((social) => (
          <a key={social.label} href={social.href} rel="me">
            {social.label}
          </a>
        ))}
        <a href={`mailto:${site.email}`}>Email</a>
      </nav>
    </article>
  );
}
