# Kaf Abbas — Portfolio

A responsive, buildless portfolio inspired by crun.ai's white canvas, blue accents, large centered typography, and soft gradients. HTML, CSS, and plain JavaScript; no package installation or framework required. All fonts and illustrations are local/system-based. No analytics, forms backend, or external runtime dependencies.

## Preview

From this folder in PowerShell:

```powershell
.\Start-Portfolio.ps1
```

Open http://127.0.0.1:3400. Keep the terminal open; Ctrl+C stops the server. The launcher reuses the workspace Python environment if available; otherwise it uses `python` from PATH. Alternatively, run `python serve.py --port 3400` or open `index.html` directly (clipboard behavior may vary for file URLs).

## Edit content

Edit `content.js`, save, and refresh the browser:

- `profile`: name, headline, introduction, email, social URLs, availability, biography, and résumé path. An empty LinkedIn URL hides its link.
- `projects`: ordered collection of projects. The first six appear initially. The remaining entries appear with **Show all projects**. Category filters are derived automatically.
- `expertise`: capability descriptions and skill tags.
- `experience`: role history.
- `unpublishedSources`: supplied Upwork portfolio URLs kept for later verification. These are not rendered as project cards.

### Add another project

Copy an object inside `projects`, give it a unique `id`, and change the fields:

```javascript
{
  id: 'unique-project-id',
  title: 'Project name',
  category: 'Applied AI', // Existing category or a new one
  eyebrow: 'SHORT PROJECT LABEL',
  description: 'A short explanation of what this project does.',
  tags: ['Python', 'FastAPI'],
  visual: 'chat', // chat, invoice, flow, face, gpu, room
  color: 'blue', // blue, violet, mint, pink, navy, sand
  // Optional: use an actual screenshot instead of the illustration:
  // image: 'assets/my-project.webp',
  // imageAlt: 'Description of the project screenshot',
  challenge: 'The problem you worked on.',
  approach: 'How you approached it.',
  result: 'What is implemented, with accurate limitations.',
  links: [{ label: 'View repository', url: 'https://github.com/you/project' }]
}
```

Use `visible: false` to hide an entry without deleting it. Images go in `assets/`. Use landscape images around 1200 × 750 pixels. Project art currently consists of custom concept illustrations, not screenshots or benchmark visualizations. No project count is hardcoded, so another 5–6 projects require no layout changes.

## Edit the design

- `theme.css`: centralized colors, fonts, section spacing, width, and corner radii.
- `styles.css`: responsive layout and component styling.
- `index.html`: section order, headings, navigation, and interface copy.
- `app.js`: rendering, illustrations, filters, project dialogs, mobile navigation, and email copy.

Change `--accent` and `--accent-hover` for primary buttons, text, and links. Illustrations use their own color palettes in `app.js`/`styles.css`; change those for a complete rebrand. System fonts avoid external downloads. To use a custom font, store licensed font files in `assets/` and add `@font-face` in `theme.css`.

## Content provenance and pending items

Content is based on the supplied résumé, local project READMEs, and public GitHub READMEs. Work experience is résumé-supplied, not independently verified. The site does not invent client endorsements or business outcomes.

- LinkedIn was a text label without a URL in the résumé; add the URL to `profile.linkedin`.
- Four Upwork detail pages could not be read during the build. Their URLs are preserved for later descriptions and images.
- Parallel-Contraction currently has a mismatched MNIST README; its description follows the supplied résumé and the case study notes the mismatch.
- Reinforcement learning is not featured as a dedicated capability yet because no specific RL implementation was available in the reviewed material. Add a concrete RL project when ready; RLHF evaluation and reinforcement learning implementation should not be conflated.
- StageAI distinguishes the working guided editor from the unverified full AI reconstruction pipeline.
- InvoiceLens is described as a rules-based extraction MVP, without unsupported real-world accuracy claims.
- Local project demo/repository URLs were not invented. Add public links to their `links` arrays when available.

## Hosting later

This is a local project as requested. Deploy these files to any static host: `index.html`, `content.js`, `app.js`, `theme.css`, `styles.css`, and `assets/`. Do not upload `.work/` or the preview scripts. No build command or backend is required. Contact buttons use email and Upwork; there is no form that silently discards messages.

## Verification

Browser checks covered initial cards, show-all behavior, category filtering, project dialogs and Escape dismissal, mobile navigation, résumé PDF delivery, email target, and JavaScript runtime errors. Layout overflow was checked at 375, 768, 1024, and 1440 pixels. A temporary six-project addition and new category verified collection expansion. Desktop and mobile screenshots were visually reviewed. External project applications and résumé claims were not re-tested as part of this website build.
