# Rantau UK (WEB '26 hackathon demo)

A one-page site for **Rantau UK**, a fictional network for Malaysians living in Britain. All of it is invented, and the page says so with a "Demo content — fictional organisation" label.

It's a Next.js app, in `app/` and `components/`. (An earlier plain HTML/CSS/JS version lives on in the git history.)

There is no backend. Buttons such as "Get tickets" and "Join" open mock forms, and nothing anyone types in is sent or stored.

---

## Quick start (Next.js app)

You need **Node.js 20.9 or newer** and npm.

```sh
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (also type-checks)
npm run start   # serve the production build
npm run lint
```

`next.config.ts` lets the dev server answer through VS Code port forwarding (`*.devtunnels.ms`), so you can share a running preview straight from the editor.

### Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 (via `@tailwindcss/turbopack`), shadcn/ui on Radix, and lucide-react icons.

> This version of Next.js has breaking changes compared with older releases. Before changing framework-level code, read `AGENTS.md` and the guides in `node_modules/next/dist/docs/`.

---

## Page structure

`app/page.tsx` renders the sections in this order:

1. `Navbar`
2. `HeroSection`: headline, CTAs, and a slider (the wau-kite illustration, then photos)
3. `AboutSection`
4. `HistorySection`: timeline with illustrated vignettes
5. `VisionMissionSection`
6. `CommitteeSection`: committee plus a chapter explorer with a UK map
7. `FestivalSection`: the flagship event (Festival Rantau), with its zones and a countdown
8. `GetInvolvedFooter`: the join call to action (`#join`), contact details and the footer

`ActionModalProvider` wraps the page and supplies the one mock-form dialog. `ScrollMotion` drives the scroll-reveal animations.

---

## Project layout

| Path | What it is |
|---|---|
| `app/layout.tsx` | Fonts (Fraunces for display, Plus Jakarta Sans for body), metadata, page background |
| `app/page.tsx` | Puts the sections together |
| `app/globals.css` | Theme tokens (CSS variables) and the Tailwind theme |
| `components/sections/` | One component per page section |
| `components/motifs/` | Original SVG art: logo, songket divider, bunga raya, wau kite, site map, UK chapter map, history vignettes |
| `components/ActionModal.tsx` | Opens the mock-form dialog; loads `ActionModalDialog.tsx` on first use |
| `components/ActionModalDialog.tsx` | The mock-form dialog itself (no network, no storage) |
| `components/HeroSlider.tsx` | Hero carousel |
| `components/PhotoSlot.tsx` | Shows a photo, or a woven placeholder when no photo is set |
| `components/ScrollMotion.tsx` | Scroll-reveal and motion helpers |
| `components/SectionHeading.tsx` | Shared section heading |
| `components/ui/` | shadcn/ui components (configured in `components.json`) |
| `data/content.json` | **Holds all of the site's copy** (the hackathon brief, v2.1) |
| `data/chapters.ts` | Invented detail for each regional chapter (`content.json` lists only the names) |
| `data/photos.ts` | Photo slots for the hero, chapters and festival zones |
| `lib/content.ts` | Typed import of `content.json` |
| `lib/songket.ts` | Shared "kain" (cloth-edge) card styling |
| `public/photos/` | Photo files |

---

## Editing

### Text

Edit `data/content.json`. The Next.js app imports it directly, so your change shows up on the next reload. Keep the `_notice` and `_rules` fields: they hold the demo disclaimer and the no-backend rule.

### Photos

1. Put the image in `public/photos/`.
2. In `data/photos.ts`, point the matching entry's `src` at it (for example `/photos/chapter-london.jpg`) and write a real `alt` description.

If you remove `src`, the slot shows a labelled woven placeholder instead of breaking. The order of entries matters: chapter photos follow the chapter order in `content.json`, and zone photos follow the order of the festival highlights.

### Look and feel

The colours are CSS variables at the top of `app/globals.css`:

| Token | Use |
|---|---|
| `--bg-page` / `--bg-surface` | Warm paper background and cards |
| `--ink-primary` / `--ink-muted` | Slate text |
| `--accent-crimson` | Primary actions (the bunga raya red) |
| `--accent-gold` | Songket gold thread |

The shadcn tokens (`--primary`, `--border` and so on) map onto these, so change the base tokens rather than the components. The design rules this repo follows are in `CLAUDE.md`, and the reasoning behind the design is in `docs/superpowers/specs/`.

---

## Other files

| Path | What it is |
|---|---|
| `wireframes/rantau-uk-low-fidelity.html` | Low-fidelity structural wireframe (open it in a browser) |
| `docs/superpowers/specs/2026-12-11-rantau-uk-site-design.md` | Design doc: intent, audience, and the decisions made from the brief |
| `CLAUDE.md` | Frontend aesthetics guidance for AI-assisted work in this repo |
| `AGENTS.md` | Next.js agent notes (`next dev` writes and rewrites this file) |

---

## Credits

- **Photos:** [Unsplash](https://unsplash.com), used under the Unsplash License (attribution not required). Each entry in `data/photos.ts` notes its Unsplash image ID so you can trace the source.
- **Illustrations and motifs:** drawn for this project as inline SVG.
- **Organisation, people, chapters and figures:** all fictional, made up for the hackathon.
