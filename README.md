# Rantau UK (WEB '26 hackathon demo)

A one-page site for **Rantau UK**, a fictional network for Malaysians in Britain. Everything about it is invented, and the page says so: "Demo content — fictional organisation".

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
