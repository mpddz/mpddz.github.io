export const site = {
  name: "M Rizal Rifa'i",
  handle: "mrizalrifa.i",
  email: "mrizxlrifxi@gmail.com",
  url: "https://8888pai.github.io",
  socials: [
    { label: "GitHub", href: "https://github.com/8888pai" },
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
