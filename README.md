# Portfolio

One set of building blocks, several views. No build step, no server: upload the files as they are and turn on GitHub Pages.

## The views

| Link | What it emphasises |
|---|---|
| `/` | Everything |
| `/web/` | Websites and web apps |
| `/design/` | Graphics and content |
| `/it/` | IT support and tools |
| `/climate/` | Climate and advocacy |

A root link such as `index.html?view=climate` also works. The separate folders exist so each link can have its own preview text when shared in a chat.

## How a page is built

1. **Hero** (always first): name, headline, intro, the view's focus line, and buttons.
2. **Sections**, in the order the view's `sections` list gives.
3. **Contact** (always last).
4. **Footer** with a link and a copy button for every view.

**The intro is shared.** The name, headline and intro paragraph live in `person` and are the same on every view. Don't add them to a lens. A lens can only add its one-line `focus` under the intro.

### Sections

| Name | What it shows | Data in `data.js` |
|---|---|---|
| `work` | Featured projects, then "More of my work" | `projects` |
| `experience` | Jobs and internships | `experience` |
| `education` | Qualifications | `education` |
| `training` | Completed courses (not certifications) | `training` |
| `advocacy` | Advocacy, with a Volunteering subheading underneath | `advocacy`, `volunteering` |
| `press` | News coverage: headline link plus a one-line note in my own words | `press` |
| `services` | What I can do for you | `services` |
| `about` | About me | `person.about` |
| `contact` | How to reach me (always shown, always last) | `person` |

A view that doesn't list a section doesn't show it. Section headings are in `sectionTitles`.

## Everyday edits

All content is in `assets/data/data.js`.

- **Change a project, service or list entry:** edit its entry.
- **Add a project:** copy an entry in `projects`, give it a new unique `id`, then add that id to the `featured` list of each lens that should lead with it. Projects not listed in a lens still appear under "More of my work".
- **Add pictures to a project:** put the files in `assets/img/` and list them under `images`, for example `images: [{ src: "assets/img/poster.png", alt: "Describe the picture" }]`.
- **Change what a view shows:** edit that lens: `focus`, `cta`, `mailSubject`, `featured` (project order), `services` (service order) and `sections` (section order).
- **Rename the Rotaract club:** change `ROTARACT_CLUB_NAME` at the top of `data.js`.
- **Move a repository to another GitHub account:** change its URL in `data.js` and nothing else.

## Adding a new view

1. In `data.js`, copy one lens and give it a new name (for example `cyber`). Set:
   - `path`: the folder, for example `"cyber/"`
   - `label`: the short name in the footer list
   - `title`: the text after the name in the browser tab
   - `focus`: one short line shown under the intro
   - `cta` and `mailSubject`
   - `featured`, `services` and `sections`
2. Copy the `it/` folder to a new folder with that name. In its `index.html`, change `data-lens="it"` to the new lens name, and update the title, description and `og:` lines.
3. Add the accent colour in `assets/css/style.css` by copying one of the `[data-lens="..."]` lines, in both the light and the dark blocks.

The new view appears in the footer list on its own.

## Publishing

Upload everything to the repository root, then in the repository settings go to Pages and publish from the main branch. All paths are relative, so it also works from a project address such as `username.github.io/portfolio/`.

Fonts (Fredoka and Nunito) are included in `assets/fonts/` under the SIL Open Font License, so the site makes no outside requests.
