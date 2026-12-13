# Kye Buffery — portfolio

Astro + TypeScript site with a calm stone palette, loud accents and a low-poly cartoon head in Three.js. Built to WCAG 2.2 Level A (and AA contrast).

## Commands

| Command           | Action                                                        |
| :---------------- | :------------------------------------------------------------ |
| `npm install`     | Install dependencies                                          |
| `npm run dev`     | Dev server at `localhost:4321` (shows draft blog posts)       |
| `npm run check`   | Type-check Astro, TS and TSX files                            |
| `npm run build`   | Type-check, then build the static site to `./dist/`           |
| `npm run preview` | Preview the production build                                  |

## Where things live

```text
src/
├── data/site.ts                 All copy: hero, work cards, about, timeline, testimonials, contact
├── content/blog/*.md            Blog posts (phase 2) — drafts until `draft: false`
├── content.config.ts            Blog collection schema
├── layouts/BaseLayout.astro     <head>, skip link, header, footer
├── components/
│   ├── SiteHeader/              Sticky header; the head docks into [data-head-slot]
│   ├── Hero/                    Headline, intro and the box the head sits in
│   ├── HeadScene/               Three.js scene (head-scene.ts) and the model (kye-model.ts)
│   ├── FeaturedWork/            Card grid
│   ├── About/                   Overview + timeline (Preact island, AboutPanel.tsx)
│   ├── Testimonials/            Manual carousel (Preact island)
│   ├── Contact/, SiteFooter/, Container/, PostCard/
├── pages/                       index, blog/index, blog/[slug]
└── styles/                      tokens, typography, fonts (Fontsource), main
```

**Editing copy:** change `src/data/site.ts`. Square-bracketed text such as `[X] hours` is a placeholder.

**Publishing a post:** set `draft: false`, add `pubDate` and `readingMinutes`. To show the Blog link in the header, set `showBlogInNav: true` in `src/data/site.ts`.

## Accessibility notes

- "Pause motion" stops the 3D head; the choice is remembered. With reduced motion on, the head starts paused and jumps to the header instead of gliding.
- The testimonial carousel never moves on its own.
- Timeline roles are buttons with `aria-expanded`; focus moves to the role's details and back.
