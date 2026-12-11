# Rantau UK — one-page site design

Date: 2026-12-11
Inputs: `data/content.json` (v2.1 brief), `wireframes/rantau-uk-low-fidelity.html` (structural wireframe), `CLAUDE.md` (frontend aesthetics guidance from Anthropic's claude-cookbooks).

The brainstorming was done without a live back-and-forth: the owner asked for the whole pipeline to run unattended, so every question below is answered from the brief, and each answer that is a judgement call is marked **(call)**.

## Intent

A hackathon entry (WEB '26) for a fictional Malaysian diaspora network. Judges should land on it and immediately feel two things: *this is warm and proudly Malaysian*, and *this was designed, not templated*. The page has to carry the five required sections and the demo label, and make the festival the obvious thing to act on.

## Clarifying questions, answered

| Question | Answer |
|---|---|
| Who is it for? | Malaysians in the UK (students, families, professionals), plus non-Malaysians curious about the festival. From the brief. |
| What should a visitor do? | Primary: get festival tickets. Secondary: join (free). From the hero CTAs in the brief. |
| Which sections are required? | about, history, vision_mission, committee, flagship_event. Optional extras (testimonials, get involved) included because they carry the "Join" CTA target `#join`. |
| Backend? | None. Buttons open mock forms; nothing is stored. From `_rules`. |
| Language? | English, Malay words left as they are. No toggle. |
| Images? | No stock photos. Every visual is original SVG/CSS (wau kite, songket lattice, monogram avatars, illustrated site map). Keeps it self-contained and avoids "AI people" imagery. **(call)** |
| Map? | Illustrated, fictional site map of Riverside Fields as SVG. No real map embed. From `_rules`. |
| Branding? | Own logo: a geometric wau kite mark. No crests, no Jata Negara, no BPN UK. |
| Tech? | Static HTML + one CSS file + one JS file, no build step, so it opens from disk and deploys to any static host. Content lives in a JS data module mirrored from `content.json` (fetching JSON breaks on `file://`). **(call)** |

## Goals / non-goals / anti-goals

- Goals: all required content, visible demo label, distinctive look, works on phone, keyboard and screen-reader friendly, respects `prefers-reduced-motion`.
- Non-goals: CMS, real ticketing, language toggle, multi-page routing.
- Anti-goals: anything that could read as a real organisation; collecting personal data; generic "AI slop" (Inter/Space Grotesk, purple gradients, identical card grids).

## Approaches considered

1. **Polish the wireframe as-is** (Tailwind CDN, mono brutalist). Fast, but the brutalist zinc look is the wireframe's language, not the brand's; Space Grotesk is named in CLAUDE.md as a font to avoid.
2. **"Songket at night"** — navy-dominant, gold-thread accents, a travel/journey metaphor (rail line for chapters, boarding passes for the committee, a lit night market for the festival). Distinctive and tied to the *merantau* idea of leaving home. **Picked.**
3. **Bright batik maximalism** — light background, saturated multi-colour batik. Joyful, but busy and hard to keep readable; risks stereotype.

Chosen: **2**, because the name itself is about journeys, and a single dominant colour with sharp gold accents is what the aesthetics guidance asks for.

## Design

### Visual system
- Palette (CSS variables): navy `#0B1033` (dominant), deep navy `#070A22`, gold `#F5C400` (accent, thread lines, CTAs), red `#B4182D` (sparingly: live dots, active states), paper `#F5F6FA` (light sections), ink `#14183D`.
- Type **(call)**: display **Gloock** (high-contrast serif, used big), body **Familjen Grotesk**, labels/data **Martian Mono**. None of the overused defaults.
- Backgrounds: songket diamond lattice built from layered `repeating-linear-gradient`s at low opacity on navy; paper sections get a faint batik dot grid; grain overlay via SVG noise.
- Motion: one orchestrated hero load (staggered reveal via `animation-delay`), wau kite sways on its string, festival string-lights twinkle, scroll-reveal on sections. All disabled under reduced motion.

### Sections (order follows the wireframe)
0. **Demo banner** — gold strip, always visible at top: "Demo content — fictional organisation".
1. **Nav** — wau mark + wordmark, numbered anchors, Join (ghost) and Tickets (gold) buttons; mobile menu.
2. **Hero** — headline in Gloock, summary, two CTAs, big animated wau SVG on the right, festival date tag. Below: 5 key facts as a row of "stitched" figures.
3. **About** — name-meaning quote as a large pull quote; description; **the Rantau Line**: 7 chapters drawn as stations on a vertical rail line (Scotland → South West). Selecting a station shows its detail card. Chapter details reuse the wireframe's copy. Implemented as an ARIA tablist.
4. **History** — horizontal scroll track of 8 milestones, each a card with a large year numeral and a unique generated motif tile; Prev/Next buttons; a gold thread runs through the track.
5. **Vision & mission** — two panels (vision on navy, mission on gold); 4 commitments with custom line icons; 3 values set as large Malay words with meanings.
6. **Committee** — 8 members as **boarding passes**: hometown → UK base as route codes, monogram avatar on a songket disc, role, bio, quote on the stub. Intro + term.
7. **Festival Rantau 2027** — dark night-market section with a string of lights across the top; live countdown to Sat 12 June 2027 11:00 Europe/London; meta (dates, hours, venue); description; 2026 stats; 5 zones; programme tabs (Sat/Sun); illustrated fictional site map SVG; ticket tiers as tear-off stubs; 3 CTAs (tickets, volunteer, stall) opening mock forms.
8. **Join** — 2 testimonials + 4 get-involved tiles (each opens a mock form).
9. **Footer** — contact (sample), socials as text linked to `#`, footer copy, demo label again.

### Forms
A single `<dialog>` reused for tickets / join / volunteer / stall / affiliate / partner / helpline. Inputs carry no `name`, the submit handler prevents default and shows a "demo — nothing was sent or stored" confirmation.

### Files
- `index.html` — markup and section shells
- `assets/css/styles.css` — all styles
- `assets/js/content.js` — data mirrored from `data/content.json`
- `assets/js/main.js` — rendering, tabs, timeline, countdown, dialog, reveal

## Left to the builder
Exact spacing, icon drawings, motif tiles per milestone, breakpoints.

## Changes made during the build (frontend-design review)
- I dropped the mono label face. Mono data labels are a generated-page tell, so data uses Familjen Grotesk with tabular figures.
- Nav links aren't numbered, because the sections aren't a sequence. Only the timeline is ordered.
- I cut back the motion: no scroll reveals and no twinkling lights. The one orchestrated moment is the hero (the kite launches, the headline settles, the string draws in), plus a slow sway on the kite. The countdown is a static day count.
- I redrew the kite's tail as an upward crescent, so it reads as a wau bulan.
