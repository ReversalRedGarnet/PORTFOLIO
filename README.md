# Portfolio

One set of building blocks, several views. No build step, no server: upload the files as they are and turn on GitHub Pages.

## The views

| Link | What it emphasises |
|---|---|
| `/` | Everything |
| `/web/` | Websites and web apps |
| `/design/` | Graphics and content |
| `/it/` | IT support and tools |

A root link such as `index.html?view=design` also works. The separate folders exist so each link can have its own preview text when shared in a chat.

## Everyday edits

All content is in `assets/data/data.js`.

- **Change a project or service:** edit its entry.
- **Add a project:** copy an entry in `projects`, give it a new unique `id`, then add that id to the `featured` list of each lens that should lead with it. Projects not listed in a lens still appear under "More of my work".
- **Add pictures to a project:** put the files in `assets/img/` and list them under `images`, for example `images: [{ src: "assets/img/poster.png", alt: "Describe the picture" }]`.
- **Change what a view says:** edit that lens (headline, intro, button text, order of projects and services).
- **Move a repository to another GitHub account:** change its URL in `data.js` and nothing else.

## Adding a new view

1. In `data.js`, copy one lens, rename it, and set its `path` (for example `"cyber/"`).
2. Copy the `it/` folder to a new folder with that name, then change `data-lens="it"` in its `index.html` to the new lens name, plus the title and description lines.
3. Add the accent colour in `assets/css/style.css`, copying one of the `[data-lens="..."]` lines.

## Publishing

Upload everything to the repository root, then in the repository settings go to Pages and publish from the main branch. All paths are relative, so it also works from a project address such as `username.github.io/portfolio/`.

Fonts (Fredoka and Nunito) are included in `assets/fonts/` under the SIL Open Font License, so the site makes no outside requests.
