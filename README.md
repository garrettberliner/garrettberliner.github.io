# garrettberliner.github.io

Personal website for **Garrett Miguel Berliner** — Technical Program / Product Manager at Microsoft. Built with pure HTML, CSS, and vanilla JavaScript (no frameworks, no build tools).

Live at: [garrettberliner.github.io](https://garrettberliner.github.io)

---

## Project Structure

```
garrettberliner.github.io/
├── index.html                  # Home: intro + photo (photo wall is commented out)
├── 404.html                    # Custom 404 error page
├── LICENSE
├── README.md
│
├── about/
│   └── index.html              # Three-paragraph bio beside a photo
│
├── experience/
│   └── index.html              # Year-by-year timeline with category filters
│
├── research/
│   └── index.html              # Catalog cards for publications & theses
│
├── cv/
│   └── index.html              # CV PDF preview + download button
│
├── resume/
│   └── index.html              # Resume PDF preview + download button
│
├── diary/                       # Diary section (currently hidden from nav)
│   ├── index.html              # Diary listing — data-driven from JSON
│   ├── entry.html              # Single diary entry detail page
│   ├── entries.json            # Diary entries data
│   └── HOW_TO_ADD_ENTRIES.md   # Instructions for adding new entries
│
└── src/
    ├── assets/
    │   ├── IMG_3456.jpg        # Profile photo (original)
    │   ├── IMG_3456-web.jpg    # Web-sized copy used on Home
    │   ├── IMG_6428.jpg        # Profile photo (original)
    │   ├── IMG_6428-web.jpg    # Web-sized copy used on About
    │   ├── photos/README.md    # How to turn the homepage photo wall back on
    │   ├── Dec-25-Resume.pdf   # Resume PDF
    │   └── Dec-25-CV.pdf       # CV PDF
    │
    ├── scripts/
    │   ├── main.js             # Mobile menu (all pages), diary rendering
    │   └── site.js             # Redesigned pages: experience filters, research card popups, photo viewer
    │
    └── styles/
        ├── main.css            # Original design (Resume, CV, Diary, 404)
        └── site.css            # Redesigned pages (Home, About, Experience, Research)
```

## Architecture

### Technology

- **Pure static HTML/CSS/JS** — no build tools, no bundler, no framework
- **Two stylesheets during the redesign** — Home, About, Experience, and Research use `site.css` + `site.js`; Resume, CV, Diary, and 404 still use the original `main.css`. Every page uses `main.js` for the mobile menu.
- **Google Fonts** — redesigned pages: Young Serif (headings), Jost (body), Courier Prime (labels). Original pages: DM Serif Display + Inter.
- **Home button** — the 🌈 in the header links home on every page (labeled "Garrett Berliner - Home" for screen readers).
- **Navigation** — static header markup in every page (no runtime fetch), so it renders instantly and works without JavaScript. The current page's link has `aria-current="page"` set in that page's HTML. When editing the nav, update all pages: `index.html`, `about/`, `experience/`, `research/`, `resume/`, `cv/`, `diary/index.html`, `diary/entry.html`, `404.html`
- **Diary** — fully data-driven from `diary/entries.json`; cards and detail pages rendered dynamically by JavaScript

### Design System (redesigned pages)

| Token | Value |
|---|---|
| Background | `#F5EDE3` (cream), `#EBE0D0` (sand bands), `#FBF6EE` (card paper) |
| Text | `#3B2A1F` (ink); muted `#745A48` |
| Header & footer | Dark `#3B2A1F` band with `#DBC7A1` (gold) accents |
| Accents | `#8B3A2A` (deep red) for labels, `#9A4A2B` for links (5.3:1 contrast) |
| Cards | Flat paper, 1px border, 4px radius — no shadows or glass effects |
| Motion | One gentle fade on the homepage intro; hover changes color only. Honors reduced motion. |

### Key Features

- **Experience timeline** — entries grouped by start year, with the year pinned beside them while scrolling (desktop). Filter buttons (Tech Industry, Education, Research & Teaching, Leadership & Development, Presentations) narrow the list. Each entry shows its main point, with a **More +** toggle for details. The TPM role nests numbered **Key workstreams** (each with its own toggle) and an **Additional** group inside More.
- **Research catalog** — publications and theses as cards (venue · location, year). **Read more** opens a popup with contribution, abstract, citation, and a link to the paper or thesis; **Presented** marks papers Garrett presented. Without JavaScript, card details appear in the page.
- **PDF pages** — Resume and CV show an inline preview with a download button below (touch devices get just the button)
- **Mobile menu** — full-screen menu (≤900px on redesigned pages, ≤768px elsewhere); closes via the toggle, a link, tapping empty space, Escape, or widening past the breakpoint; keeps keyboard focus inside while open
- **Accessibility** — skip link, visible focus rings, `aria-current`, `aria-pressed` filters, keyboard-operable toggles and popups, WCAG AA color contrast
- **No-JavaScript support** — an inline `<head>` script adds `js` to `<html>`; without it, mobile nav links render inline and Experience shows every entry
- **Open Graph + Twitter Card meta** — rich previews on social media sharing
- **Custom 404 page** — with navigation back to the site

### Editing content

- **Experience / Research** — plain static HTML. Copy an existing `<article class="entry">` (Experience) or card + its `<dialog>` (Research) and edit the text. Experience entries need a `data-cat` of `work`, `education`, `teaching`, `leadership`, or `talks` so the filters pick them up.
- **Homepage photo wall** — commented out in `index.html` (search for "PHOTO WALL"); see `src/assets/photos/README.md` to turn it back on.

### JavaScript

- **main.js** — mobile menu (open/close, Escape, tap-outside, focus trap, `inert` background, breakpoint reset via the toggle's `data-breakpoint`) and the diary loader (entry text is HTML-escaped)
- **site.js** — experience filters, research card popups (native `<dialog>`), and the photo-wall viewer

## Local Development

```bash
# Clone the repo
git clone https://github.com/garrettberliner/garrettberliner.github.io.git
cd garrettberliner.github.io

# Serve locally (any static server works)
npx http-server -p 8080 -c-1

# Open http://localhost:8080
```

No build step required — edit HTML/CSS/JS directly and refresh.

## License

MIT — see [LICENSE](LICENSE) for details.