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

1. **Hero** (always first): headline, intro, the view's focus line (ending with a "See everything" link), and buttons. On wider screens a decorative dot field fills the right-hand side.
2. **Sections**, in the order the view's `sections` list gives.
3. **Contact** (always last).
4. **Footer** with a link and a copy button for every view.

**The intro is shared.** The name, headline and intro paragraph live in `person` and are the same on every view. Don't add them to a lens. A lens can only add its one-line `focus` under the intro. The "all" lens has no focus line.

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
- **Add pictures to a project:** see "Pictures" below.
- **Add a "How I built it" write-up:** give the project a `story` list of short paragraphs, for example `story: ["First paragraph.", "Second paragraph."]`. The card shows it under a "How I built it" toggle, below the summary and above the "Built with" tags. Leave `story` out and the toggle does not appear. It opens with a click, or with Enter or Space from the keyboard, and always prints open.
- **Change what a view shows:** edit that lens: `focus`, `cta`, `mailSubject`, `featured` (project order), `services` (service order) and `sections` (section order).
- **Rename the Rotaract club:** change `ROTARACT_CLUB_NAME` at the top of `data.js`. It is used in the Volunteering entry; the "Rotaract graphics" project card has its own `name`.
- **Move a repository to another GitHub account:** change its URL in `data.js` and nothing else.

## Pictures

1. Put the original pictures in `_incoming/` at the top of the repository. Name each file the way you want it on the site, for example `rotaract-polio-poster.png`. This folder is in `.gitignore`, so the originals are never committed.
2. Run `powershell -ExecutionPolicy Bypass -File tools/resize-images.ps1`. For each picture it writes two JPEGs (80% quality) to `assets/img/`: one at most 1600px wide, and an 800px-wide thumbnail ending in `-thumb.jpg`. It skips files that already exist, leaves the originals alone, and warns if a picture is over 250 KB or a thumbnail is over 100 KB.
3. The script ends by printing one line per picture. Paste those lines into the project's `images` list in `data.js` and write the `alt` text: what the picture shows, in a sentence.

```js
images: [
  { src: "assets/img/rotaract-polio-poster.jpg", thumb: "assets/img/rotaract-polio-poster-thumb.jpg", width: 800, height: 1125, alt: "Describe the picture" }
]
```

Pictures sit in the same 8:5 box on every card and are cropped to fit it. One picture fills the box (screenshots at 800x500 are exactly 8:5, so nothing is cut off). Two sit side by side, and three or four make a 2 by 2 grid. Each links to the full-size picture. `width` and `height` are the thumbnail's size.

To show one picture and keep a second one a click away, give the project a `more` entry with the second picture's full-size file. The card then shows a small "More screenshots" link under the picture that opens it:

```js
more: { src: "assets/img/sipastpapers-browse.jpg", alt: "Describe the picture" }
```

To show pictures that belong together, such as a carousel, give the project a `set`. The card shows a "See more" link next to where "More screenshots" would be; it opens a dialog with the set three to a row, each linking to its full-size picture. Escape, the Close button or a click outside closes it. The `label` names the dialog for screen readers and is not shown. The set is not printed (the card's own pictures are). A set's tiles are small, so its thumbnails can be narrower: the Rotaract card uses `-ThumbWidth 400` for its carousel and `-ThumbWidth 600` for its two posters. The script uses one width per run and skips pictures it has already made, so put one batch in `_incoming/`, run it, then add the next batch and run it again.

```js
set: {
  label: "Breast cancer myth vs fact carousel, 9 cards",
  images: [
    { src: "assets/img/rotaract-breast-cancer-01-cover.jpg", thumb: "assets/img/rotaract-breast-cancer-01-cover-thumb.jpg", width: 400, height: 500, alt: "Describe the picture" }
  ]
}
```

## Adding a new view

1. In `data.js`, copy one lens and give it a new name (for example `cyber`). Set:
   - `path`: the folder, for example `"cyber/"`
   - `label`: the short name in the footer list
   - `title`: the text after the name in the browser tab
   - `focus`: one short line shown under the intro
   - `cta` and `mailSubject`
   - `featured`, `services` and `sections`
2. Copy the `it/` folder to a new folder with that name. In its `index.html`, change `data-lens="it"` to the new lens name, and update the title, description and `og:` lines. `og:url` is the new folder's full address, `og:image` is `assets/og/<lens name>.jpg` at the full address, and `og:image:alt` ends with the new `title`.
3. Copy the theme script in `<head>` exactly as it is (see "Theme" below).
4. Run `tools/make-share-images.ps1` (see "Favicon and link previews" below) to make the new view's link preview.
5. Add a button for the new view to `404.html`.

The new view appears in the footer list, and in the terminal's `views` command, on its own. Every view uses the same gold accent; the focus line is what tells them apart.

## Look and feel

- **Theme.** Dark is the default; the round button in the header switches to light. The first visit follows the system setting (dark if there is none), and the choice is remembered in `localStorage`.
- **The theme script in `<head>` is copied into all five `index.html` files** (root, `web/`, `design/`, `it/`, `climate/`) **and into `404.html`**. It must stay identical in all six: if you change it, change all six at once.
- **Colours** are the tokens at the top of `assets/css/style.css`. Every text and background pair meets WCAG AA (4.5:1):

  | Pair | Dark | Light |
  |---|---|---|
  | text on background | 14.94 | 17.46 |
  | text on card | 13.24 | 18.88 |
  | muted on background | 7.60 | 6.89 |
  | muted on card | 6.73 | 7.46 |
  | gold on background | 7.70 | 5.51 |
  | gold on card | 6.82 | 5.96 |
  | button text on gold | 8.79 | 5.96 |
  | gold on status pill | 6.06 | 4.98 |

  If you change a colour, check the new pair still reaches 4.5:1.
- **Project cards.** One column on phones, two from 40rem (640px), three from 64rem (1024px). Every card is one column wide, a card alone on the last row too. Every card has the same slots in this order: title, status, pictures, picture links, summary, "How I built it", built-with tags, links. Cards side by side line up slot by slot (CSS subgrid): a card without something leaves that slot blank, and a slot no card in the row uses takes no space. Opening "How I built it" makes that slot taller for the whole row, so the tags and links stay level. In a row where any card has "How I built it", every card shows the divider line above it. Which cards share a row depends on the column count, so `watchGrid()` in `app.js` works that out (CSS can't), again whenever the column count changes.
- **Tide line.** Where a row of cards has empty columns (the last row, when it is not full), a still wave of 53 gold dots fills them: `tideLine()` in `app.js`, centred in the row's height and scaled without stretching. It has no border or background, never moves, and is hidden with one column and when printing. Its dots have a radius of 2.4 in a drawing 760 wide, but are never drawn smaller than 2px in radius on screen, so it stays visible when it spans only one column.
- **Hidden terminal.** Press `~` (or the backtick key), or the "psst, press ~" line in the footer, to open a small terminal. Type `help` to see its commands. It only knows a fixed list of commands and only ever prints plain text.
- **Dot field.** The hero's dot field is drawn by `dotField()` in `app.js` from a fixed seed, so it starts the same on every load. Its dots are grouped in four rings that turn slowly around the arc's centre, neighbouring rings in opposite directions (60 to 90 seconds a turn; the speeds are in `style.css`). With a mouse or trackpad, the rings also lean towards the pointer: up to about 7px for the outer ring and 1.5px for the inner one, easing over 1.8 seconds. The dots stay inside the field's own box, which never overlaps the text. The field is hidden on screens narrower than 48rem, where the text fills the width and there is no empty space for it.
- **Lagoon strips.** Each gap between sections (the one under the hero too) holds a thin band of small gold dots in five rows, drawn by `lagoonStrips()` in `app.js`, in place of a plain line. At rest the dots only sway a little. A mouse or trackpad moving over a strip leaves a small wake; on a phone or with a pen a tap drops one stone, and dragging a finger just scrolls the page. Which one happens depends on the kind of pointer, not the screen size. A strip is 48px tall and reaches into the empty padding either side, so the gaps are the same size as before and it never sits over text. The resting opacity is `--lagoon-rest` plus up to `--lagoon-depth` for the front row, set per theme with the colours in `style.css` (the light theme is a little stronger so it reads as softly). The height is in both `style.css` and `app.js`: change both. Strips are hidden when printing, and the line comes back.
- **Motion.** The dot field's turning, lean and twinkle, the lagoon strips' sway and wake, the scroll reveal and the card lift are all switched off for visitors who ask their system for reduced motion (the strips then show still dots). The dot field also stops while the tab is hidden or the hero is scrolled out of view, and each lagoon strip only runs while it is on screen and the tab is visible.

## Favicon and link previews

- **Favicon.** `assets/icons/favicon.svg` is a wave of five gold dots over four descending panpipes, on a charcoal tile. It is written by hand and is the only source of the icon: edit it to change the design. It looks the same in light and dark mode. `favicon-32.png` is a copy for browsers that can't show SVG icons, and `apple-touch-icon.png` (180px, square corners, which phones round themselves) is for phone home screens. All five `index.html` files and `404.html` link to them with `?v=2` on the end. Browsers keep favicons for a long time, so after changing the icon, raise that number in all 18 links (three in each file) so they fetch the new one. A phone that already has the site on its home screen keeps the old icon until it is removed and added again.
- **Link previews.** When a link is shared in a chat or on social media, the app shows `assets/og/<view>.jpg` (1200x630): the headline, the dot field, your name and, on every view except the root, the view's title. Each `index.html` names its own picture in its `og:image` line. A `?view=` link such as `index.html?view=climate` is the root page, so it shows the root preview; share the folder link (`climate/`) instead. The footer's copy buttons already copy folder links.
- **Remaking them.** Run `powershell -ExecutionPolicy Bypass -File tools/make-share-images.ps1`. It opens the pages in `tools/og/` in a hidden Edge window, draws the two favicon PNGs from `favicon.svg`, takes the preview pictures and replaces the files above. Run it after changing `favicon.svg`, the headline, a view's title or the dot field. Add `-IconsOnly` to remake only the two PNGs and leave the previews alone. To change the preview design, edit `tools/og/template.html`. The pages in `tools/` are not part of the site and nothing links to them.
- **The dot field in the previews may change.** The previews were made before the dot field's rings started to turn. The template stops the dots twinkling but not the rings turning, so a full run may catch the rings partway round and give slightly different previews. This hasn't been tested; check the five pictures after a full run.

## Site address

<!-- SITE ADDRESS: https://reversalredgarnet.github.io/PORTFOLIO/ -->
The site's full address is **`https://reversalredgarnet.github.io/PORTFOLIO/`**. Most of the site uses relative paths and doesn't need it, but two things do:

- **Link previews.** `og:url` and `og:image` in the five `index.html` files must be full addresses, because chat apps fetch them from outside the site. They start with the address above.
- **`404.html`.** GitHub Pages sends it for a missing page at any depth (`/PORTFOLIO/web/nope/deeper` too), so relative paths would break there. Every path in it starts with `/PORTFOLIO/`, and a comment at the top of the file says so.

If you move to a custom domain or rename the repository, search the repository for `reversalredgarnet.github.io/PORTFOLIO/` and replace it in the five `index.html` files, change `/PORTFOLIO/` in `404.html` (with a custom domain it becomes `/`), and update the address in this section.

## Publishing

Upload everything to the repository root, then in the repository settings go to Pages and publish from the main branch. Pages and assets use relative paths, so the views work from any project address; only the link preview addresses and `404.html` depend on the site address above.

Fonts (Bricolage Grotesque, Inter and JetBrains Mono) are included in `assets/fonts/` under the SIL Open Font License, so the site makes no outside requests. See `assets/fonts/LICENSE-NOTE.md`.

The two fonts used at the top of the page (Bricolage Grotesque bold and Inter regular) are preloaded by two `<link rel="preload">` lines in the `<head>` of all five `index.html` files and `404.html`, so they arrive before the page is drawn. Until they arrive, a stand-in (Arial, scaled to the same size) is shown; its sizes are the "Fallback" `@font-face` rules near the top of `style.css`. If you change a font, update the preload lines in all six files and measure the stand-in sizes again, or the page will jump as the font loads.
