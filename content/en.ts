import type { Dictionary } from "./types";

export const en: Dictionary = {
  metaDescription:
    "Software engineer and writer. Notes on building for the web, developer experience, and learning in public.",
  bio: [
    "I'm M Rizal Rifa'i, a software engineer who builds for the web. I like small tools, clear interfaces, and software that does one thing well.",
    "This is where I keep notes and longer writing. Everything here is plain text and loads fast on purpose.",
  ],
  notesHeading: "Notes",
  blogHeading: "Writing",
  notes: [
    {
      slug: "beliefs",
      title: "Things I believe",
      paragraphs: [
        "Simple beats clever. The best software is the software people can understand, change, and trust.",
        "Most of the value is in the boring parts: clear names, honest errors, and tests that describe behavior.",
      ],
    },
    {
      slug: "developer-experience",
      title: "Developer experience",
      paragraphs: [
        "Good developer experience is about removing friction: fast feedback, readable errors, and defaults that are hard to get wrong.",
        "It is also a form of empathy. Every sharp edge in a tool is a small tax paid by everyone who uses it.",
      ],
    },
    {
      slug: "personal-software",
      title: "Personal software",
      paragraphs: [
        "Some of the most interesting software is built for an audience of one: a script that saves ten minutes a day, a page that only you read.",
        "Personal tools are where you can experiment without a roadmap, and often where the best ideas come from.",
      ],
    },
    {
      slug: "linux-experience",
      title: "Using Linux",
      paragraphs: [
        "Linux has been my daily driver for years. What I like most is that nothing is hidden: when something breaks, I can read the logs, find the config, and fix it myself.",
        "The terminal-first workflow keeps me fast. A good package manager, a few dotfiles, and a tiling window manager cover most of what I need.",
        "The tradeoff is tinkering. It is easy to spend an evening tweaking instead of working, so I try to keep my setup boring and reproducible.",
      ],
    },
    {
      slug: "coffee-tea-water",
      title: "Coffee, tea, or water",
      paragraphs: [
        "Coffee to think, tea to calm down, water to remember that I am a human and not a machine.",
        "A morning without coffee usually ends in a commit that just says \"fix\".",
        "Tea is for reading someone else's code: calmer, more patient. Water is the drink in between: after the third coffee and before the fourth.",
      ],
    },
    {
      slug: "critical-and-realistic",
      title: "Critical and realistic",
      paragraphs: [
        "I tend to question things before accepting them. Not to look smart, but because an untested idea usually gets expensive later.",
        "Being realistic is not being pessimistic. It is about separating what I hope is true from what is actually happening, and deciding from there.",
        "In practice: look for evidence first, separate facts from assumptions, and plan for the unpleasant possibilities. After that, optimism is allowed.",
      ],
    },
  ],
  posts: [
    {
      slug: "hello-world",
      title: "Hello, world",
      date: "2026-08-01",
      summary: "Why I finally started writing things down.",
      paragraphs: [
        "This is the first post on this site. I have been meaning to write more for a long time, and a small static site felt like the lowest-friction way to start.",
        "The plan is simple: publish short notes when I learn something, and longer essays when an idea deserves the space. No schedule, no newsletter popup.",
      ],
    },
    {
      slug: "why-minimal-websites",
      title: "Why I keep my website boring",
      date: "2026-07-18",
      summary: "No animations, no popups, just text.",
      paragraphs: [
        "A personal site does not need to be a product launch. Text, links, and a readable font are enough to say who I am and what I am thinking about.",
        "Boring also means fast, accessible, and easy to maintain. I would rather spend the time writing than tuning an animation.",
      ],
    },
    {
      slug: "learning-in-public",
      title: "Learning in public",
      date: "2026-11-02",
      summary: "Writing as a way to think clearly.",
      paragraphs: [
        "Writing forces you to notice what you do not actually understand. A vague paragraph is usually a vague idea.",
        "Publishing makes it a little uncomfortable, which is exactly why it works. The point is not to be right, it is to be corrected.",
      ],
    },
    {
      slug: "running-a-game-server",
      title: "Two years of running a game server",
      date: "2026-12-20",
      summary: "What managing a private server for two years taught me about operations and people.",
      paragraphs: [
        "For about two years I ran a private game server. It started as a whim with a few friends, and slowly became a place people used every day.",
        "The job was not just keeping it online. There were updates, configuration, backups, late-night debugging, dealing with problem players, and keeping the community alive. I learned that uptime is really about small, repeated details: working backups, readable logs, and changing one thing at a time.",
        "What stuck with me most was not the technical part but the people. I saw how a community grows, why rules need to be clear, and how one small decision can change the mood of a whole server.",
        "After two years I stopped. Not because I got bored, but because it was time to move on. That experience is a big part of why I am comfortable with Linux, troubleshooting, and operational responsibility.",
      ],
    },
  ],
  footer: "Built with Next.js",
  back: "← Back",
};
