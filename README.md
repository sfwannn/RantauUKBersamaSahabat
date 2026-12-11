# Rantau UK (WEB '26 hackathon demo)

A one-page site for **Rantau UK**, a fictional network for Malaysians in Britain. Everything about it is invented, and the page says so: "Demo content — fictional organisation".

## Next.js app (current)

Next.js 16 (App Router), TypeScript, Tailwind CSS 4 and shadcn/ui. It reads all copy straight from `data/content.json`, so there is nothing to copy across.

```sh
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (type-checks too)
npm run lint
```

| Path | What it is |
|---|---|
| `app/` | Layout (fonts), page, theme tokens in `globals.css` |
| `components/sections/` | One component per page section |
| `components/motifs/` | Original SVG art: logo, songket strip, hero wau, site map, UK map, history vignettes |
| `components/ActionModal.tsx` | The single mock-form dialog (no network, no storage) |
| `components/ui/` | shadcn/ui components |
| `data/chapters.ts` | Invented chapter detail for the chapter explorer (content.json only lists names) |

## Static version (original)

Open `index.html` in a browser. There's no build step and no backend. Buttons open mock forms, and nothing anyone enters is sent or stored.

| Path | What it is |
|---|---|
| `index.html` | The page |
| `assets/css/styles.css` | Styles (the "songket at night" theme) |
| `assets/js/content.js` | Content, copied from `data/content.json` |
| `assets/js/main.js` | Rendering, tabs, timeline, countdown, mock forms |
| `data/content.json` | The hackathon content brief (v2.1) |
| `wireframes/` | The low-fidelity structural wireframe |
| `docs/superpowers/specs/` | The design doc |

If you change `data/content.json`, copy it into `assets/js/content.js` too, or the page won't pick up the change.
