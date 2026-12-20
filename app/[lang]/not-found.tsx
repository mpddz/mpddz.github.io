import Link from "next/link";

export default function NotFound() {
  return (
    <article className="prose">
      <h1>404</h1>
      <p>Halaman tidak ditemukan. / Page not found.</p>
      <p>
        <Link href="/id/">Kembali ke beranda</Link> ·{" "}
        <Link href="/en/">Go home</Link>
      </p>
    </article>
  );
}
