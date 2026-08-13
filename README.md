# Personal Portfolio — Template

A professional, lightweight personal portfolio for an AI / ML / computer vision /
embedded systems engineer. Plain **HTML + CSS + vanilla JavaScript** — no build
step, no frameworks, no dependencies. Designed to be published directly on
**GitHub Pages** and edited by hand.

This repository is currently a **template**: every piece of personal content
(name, bio, experience, projects, publications, links, CV) is a placeholder in
square brackets, e.g. `[Your Name]`, `[Project Title]`. Nothing about you has
been invented — replace the placeholders with your real information before
publishing.

---

## 1. Folder structure

```
.
├── index.html                 → the whole one-page site (all sections)
├── project.html                → reusable project detail page (?slug=...)
├── styles.css                  → all styles (design tokens + components)
├── script.js                   → project data + all interactive behavior
├── README.md
├── LICENSE
│
├── favicon/
│   ├── favicon.svg             → browser tab icon (source)
│   ├── favicon.ico
│   ├── favicon-16x16.png
│   ├── favicon-32x32.png
│   └── apple-touch-icon.png
│
└── assets/
    ├── images/
    │   ├── profile.jpg         → ADD YOUR PHOTO HERE (not included yet)
    │   └── profile-placeholder.svg   → shown automatically until you add profile.jpg
    ├── projects/
    │   └── project-placeholder.svg   → shown automatically for any missing project image
    ├── videos/
    │   └── PLACE_VIDEOS_HERE.txt
    └── cv/
        └── PLACE_CV_HERE.txt   → add CV.pdf here
```

No `node_modules`, no build tools, no config files. Everything you need to
edit is in `index.html`, `project.html`, `styles.css`, and `script.js`.

---

## 2. Run it locally

Because the project uses `fetch()` to check whether your CV/media files
exist, opening `index.html` directly with `file://` will show those checks as
unavailable in some browsers. Serve the folder over a tiny local HTTP server
instead:

```bash
# Python (already on most systems)
python3 -m http.server 8000

# then open:
# http://localhost:8000
```

No install, no build, no watch process — just edit a file, save, and refresh.

---

## 3. Publish on GitHub Pages

1. Push this repository to GitHub as `<yourusername>.github.io` (a **user
   site**), or any other repository name (a **project site**).
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to `Deploy from a branch`,
   branch `main`, folder `/ (root)`. Save.
4. Wait a minute, then visit the URL GitHub shows you (for a user site:
   `https://<yourusername>.github.io`).

That's it — there is no build step, so whatever is on the `main` branch is
exactly what gets served.

---

## 4. Content checklist — what to replace

Search the project (Ctrl/Cmd+Shift+F in your editor, or `grep -rn "\[" index.html`)
for square-bracket placeholders and fill them in. The main ones:

| Placeholder | Where | What to do |
|---|---|---|
| `[Your Name]` | `index.html` (title, nav, hero, footer), `project.html` (nav, footer) | Replace with your real name everywhere it appears |
| `your.email@example.com` | hero, contact, footer | Replace with your real email (used in `mailto:` links) |
| `https://github.com/yourusername` | hero, contact, footer, projects noscript | Replace with your GitHub profile URL |
| `https://linkedin.com/in/yourusername` | hero, contact, footer | Replace with your LinkedIn URL |
| `https://scholar.google.com/citations?user=yourid` | hero, contact, footer | Replace with your Google Scholar URL (or delete this link if not applicable) |
| `[YOUR BIO]` and About section text | `index.html` → `#about` | Write your real bio, research interests, engineering focus |
| Experience `.timeline__item` blocks | `index.html` → `#experience` | Replace placeholder role/company/dates/description |
| Skills tags | `index.html` → `#skills` | Replace example technologies with your verified skills |
| `projects` array | `script.js` (top of file) | Replace with your real projects (see §5) |
| Publication `.publication-card` blocks | `index.html` → `#research` | Replace with real publications, or remove the block(s) if none yet |
| `assets/cv/CV.pdf` | `assets/cv/` | Add your real CV file (see §7) |
| `assets/images/profile.jpg` | `assets/images/` | Add your real photo (see §6) |

The site is designed so that **nothing looks broken** while placeholders are
still in place — images fall back to clean SVG placeholders, and the CV
button automatically shows "CV coming soon" until `CV.pdf` exists.

---

## 5. Adding / editing projects

All project content lives in **one place**: the `projects` array at the top
of `script.js`. Both the project grid on the home page and every project
detail page (`project.html?slug=...`) are generated from this array — you
never need to create a new HTML file for a new project.

```js
const projects = [
  {
    slug: 'my-project',          // used in the URL: project.html?slug=my-project
    title: 'My Project',
    category: 'Computer Vision', // used for the filter pills
    year: '2026',
    summary: 'One or two sentence summary shown on the card and page header.',
    image: 'assets/projects/my-project-cover.jpg',
    technologies: ['Python', 'PyTorch'],
    links: { github: 'https://github.com/you/my-project', demo: '', paper: '' },
    media: { type: 'image', src: 'assets/projects/my-project-cover.jpg' },
    overview: 'What the project is and what problem it solves.',
    // ...see the full list of optional fields in the comment above the array
  },
];
```

Every field except `slug`, `title`, `category`, `year`, and `summary` is
**optional** — leave a field out and that part of the project page (e.g.
"Dataset", "Metrics", "Challenges") simply doesn't render. Look at the three
example entries already in `script.js`: the first uses almost every field,
the other two show a minimal project with only a few fields.

To remove the example projects, delete their objects from the array. To add
a new project, copy an object and edit it.

### Category filter pills

The row of filter buttons above the project grid is generated automatically
from the distinct `category` values in your data — no extra configuration
needed.

---

## 6. Adding images

- **Profile photo:** save it as `assets/images/profile.jpg`. The About
  section already points at this path — no HTML edit required. Until the
  file exists, a neutral placeholder silhouette is shown automatically.
- **Project images:** reference them from the `image` (card thumbnail) and
  `media.src` (large hero image) fields in `script.js`. A neutral gray
  placeholder is shown automatically for any missing file.
- Keep images reasonably small (a few hundred KB, not multiple MB) — the
  site does not resize images for you. JPEG/WebP for photos, PNG for
  screenshots with text/UI, SVG for diagrams/icons.

---

## 7. Adding your CV

Save your résumé as:

```
assets/cv/CV.pdf
```

The "Download CV" buttons already point at this exact path. On page load,
`script.js` does a same-origin `HEAD` request to check the file exists; if it
does, the buttons work normally and a small "PDF available" status shows in
the CV section. If it doesn't exist yet, the buttons are automatically
disabled and show "CV coming soon" instead of a broken download link.

---

## 8. Adding project videos

Save short, compressed `.mp4` files in `assets/videos/`, then reference the
path in a project's `media` field in `script.js`:

```js
media: { type: 'video', src: 'assets/videos/my-project-demo.mp4', poster: 'assets/projects/my-project-cover.jpg' }
```

Videos use `preload="none"` and are only fetched when a visitor presses play
on the project page — they never slow down page load. If the file doesn't
exist yet, the site automatically shows a "demo placeholder" instead of a
broken video player.

For an **external demo** (e.g. a Hugging Face Space, Colab notebook, or a
deployed web app) or a small **interactive JS demo**, the cleanest option
with this architecture is to add a project section describing it and link
out via the `demo` field in `links` — or, for something embedded in the
page, add an `<iframe>` inside the relevant `.project-section` in
`renderProjectDetail()` in `script.js`. This is intentionally left for you
to add later, once you actually have a demo to embed — the layout already
has a natural place for it (`.media-frame` at the top of the project page).

---

## 9. Adding publications

Publications are plain HTML in `index.html` (`#research` section) rather
than JS-driven, because they're usually few and don't need a click-through
detail page. Duplicate a `<article class="publication-card">` block and
edit its title, authors, venue, abstract, keywords, and links. Delete the
example block once you have real entries, or leave the section as-is (with
its placeholders) if you have no publications yet.

---

## 10. Changing colors & theme

All colors, spacing, radii, shadows, and fonts are defined once as CSS
variables at the top of `styles.css` (`:root { ... }`), with separate
overrides for dark mode right below. Change a value there and it updates
everywhere it's used — no need to hunt through the file for hard-coded
colors.

```css
:root {
    --color-bg: #faf9f6;
    --color-accent: #0f5c56;   /* main brand color used for links, buttons, highlights */
    --font-display: Georgia, 'Iowan Old Style', 'Times New Roman', serif;
    --font-body: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
    /* ... */
}
```

Dark mode is automatic (follows the visitor's OS setting) and can also be
toggled manually with the sun/moon button in the header; the choice is
remembered in `localStorage`.

---

## 11. Security

- **No external scripts, fonts, or trackers.** The entire site is
  self-contained HTML/CSS/JS — nothing is loaded from a CDN or third-party
  domain, so there's nothing to break, be blocked, or leak visitor data to.
- **No `eval`, no `Function()`, no dynamic `<script>` injection.**
- **No inline event handler attributes** (`onclick="..."` etc.) — all
  behavior is wired up in `script.js` with `addEventListener`.
- Where the page builds HTML dynamically (`innerHTML` in `script.js`), the
  data always comes from the local, author-controlled `projects` array in
  the same file — never from the URL, a form, or any remote source. The one
  place a URL value is read (`?slug=` in `project.html`) is only used to
  *look up* a matching object by exact string comparison; it is never
  written into the page.
- No backend, no database, no API keys, no credentials — there is nothing
  secret in this repository, so there's nothing to leak.
- The contact section uses a plain `mailto:` link rather than a form, since
  a static GitHub Pages site cannot actually send email — this avoids a
  fake "Send" button that silently does nothing.

---

## 12. Performance & accessibility

- No frameworks, no build output, no web fonts — the whole site is a few
  small HTML/CSS/JS files plus your own images.
- Images use `loading="lazy"`; the CV/video existence checks are small,
  same-origin `HEAD` requests.
- Respects `prefers-reduced-motion` (scroll-reveal and smooth scrolling are
  disabled for visitors who ask for reduced motion).
- Semantic HTML landmarks (`header`, `nav`, `main`, `section`, `footer`),
  a "skip to content" link, visible keyboard focus states, and `alt` text
  on images.

---

## 13. External dependencies

**None.** No CDN links, no npm packages, no analytics, no web fonts. The
site relies only on system fonts and the browser's built-in `fetch`,
`IntersectionObserver`, and `localStorage` APIs.

---

## 14. Known limitation

`project.html` renders its content client-side based on the `?slug=` query
string, so individual project pages don't get unique server-rendered
`<title>`/meta tags for search engines or link previews (the page title is
updated after load, via JavaScript). This keeps the architecture simple —
one template file instead of one HTML file per project. If you later want
richer per-project SEO/social previews, the straightforward upgrade is to
duplicate `project.html` into a static file per project (e.g.
`projects/my-project.html`) with its own `<title>` and Open Graph tags; the
rest of the markup and `styles.css` can stay the same.
