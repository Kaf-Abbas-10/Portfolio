# Kaf Abbas — Portfolio

Static, buildless portfolio (HTML + CSS + plain JS). No install, no framework, no external requests. Fonts (Inter Tight, JetBrains Mono — SIL Open Font License) are bundled in `assets/fonts/`.

## Run locally

```bash
python3 serve.py          # http://127.0.0.1:3400
```

On Windows: `.\Start-Portfolio.ps1`. Opening `index.html` directly also works.

## Edit content

Everything is in `content.js` (based on the Dec 2026 résumé):

- `profile` — name, role, email, links, location + time zone (for the footer clock), education. Empty `linkedin` / `leetcode` hide those links.
- `marquee` — names in the scrolling strip under the hero.
- `experience` — roles, newest first. `start` / `end` (`YYYY-MM`) place the bar on the timeline; `end: null` draws an open-ended bar.
- `projects` — featured projects. `visual: 'stageai'` or `'ezdrive'` picks the drawn cards; `stats` are the big orange numbers.
- `more` — small file-style cards under "More on GitHub". `visible: false` hides one.
- `skills` — one carousel card per group (education is added as the last card).

The hero headline lives in `index.html`.

The résumé download is `assets/Kaf-Abbas-Resume.pdf`.

## Edit the design

- `theme.css` — colours (one accent: `--accent`), fonts, gutter, corner radius.
- `styles.css` — layout and components.
- `app.js` — rendering, SVG project illustrations, timeline, carousel, compare slider, clock.

Add `?static` to the URL to turn off animations (useful for screenshots).

## Deploy

Upload `index.html`, `content.js`, `app.js`, `theme.css`, `styles.css` and `assets/` to any static host (GitHub Pages, Netlify, Vercel). No build step.
