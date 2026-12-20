export const site = {
  name: "mpdd",
  handle: "mpddz",
  email: "mrizxlrifxi@gmail.com",
  url: "https://mpddz.github.io",
  socials: [
    { label: "GitHub", href: "https://github.com/mpddz" },
    { label: "Instagram", href: "https://instagram.com/mrizalrifa.i" },
  ],
};

// Injected by the deploy workflow; empty for <user>.github.io repos.
// Keep in sync with `basePath` in next.config.mjs.
export const basePath = process.env.BASE_PATH ?? "";

// Absolute URL that respects the GitHub Pages base path.
export function absoluteUrl(path: string): string {
  return `${site.url}${basePath}${path}`;
}
