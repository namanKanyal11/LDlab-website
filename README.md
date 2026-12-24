# Learning and Decisions Lab (LDL) — Website

Official static website for the **Learning and Decisions Lab** at **IISER Bhopal**.
No build tools, npm, or frameworks required — plain HTML, CSS, and JavaScript hosted directly on GitHub Pages.

- **Themes:** Paper & Cobalt (Light) ↔ Midnight Policy (Dark), with a unified Midnight Slate footer
- **Single source of truth:** Nearly all lab content (members, publications, news, gallery, links) lives in **`data.js`**

---

## Folder Structure

```text
ldl-website/
├── index.html              # Home page (hero, highlights, latest news)
├── data.js                 # ★ EDIT THIS FILE for 95% of content updates
├── style.css               # Shared colors, typography, layout, footer
├── layout.js               # Shared navbar, theme toggle, footer, helpers
├── 404.html                # Custom "page not found" page (self-contained)
├── research/index.html     # Research directions
├── people/
│   ├── index.html          # Faculty, students, and alumni
│   └── pi/index.html       # Principal Investigator profile
├── publications/index.html # Filterable papers list + BibTeX
├── play/index.html         # Interactive Gridworld Value Iteration playground
├── gallery/index.html      # Minimal photo grid + lightbox
├── contact/index.html      # Lab address, Join form, IISER Bhopal map card
└── assets/
    ├── favicon.svg
    ├── people/             # Member portraits (create if not present)
    └── gallery/            # Lab photos (create if not present)
```

> **Note:** The interactive RL playground folder is named **`play/`** (not `demo/`).

---

## Previewing Locally (Before Pushing)

1. Open the `ldl-website` folder in **VS Code**.
2. Install the **Live Server** extension (by Ritwick Dey) if you haven't already.
3. Right-click `index.html` → **Open with Live Server**.
4. After editing files, press **`Ctrl + Shift + R`** (`Cmd + Shift + R` on Mac) to hard-refresh and clear cached styles/scripts.

---

## How to Edit Content (`data.js`)

**Golden rule:** You almost never need to edit HTML files. Open **`data.js`**, make your change, save, and refresh.

### 1. Lab Info, Email, Map & Form Links (`LAB_DATA.meta`)

Inside `LAB_DATA.meta`, you can update:
- `labName`, `institute`, `locationLines` (displayed on the Contact page)
- `email` (used for the Copy Email button and `mailto:` link)
- `joinFormUrl` (prospective students Google Form link)
- `mapsUrl` (exact Google Maps share pin URL for your building)
- `githubUrl` and `instituteUrl`

### 2. Adding a Person, Publication, Research Theme, or News Item

1. Open `data.js` and find the matching section (`LAB_DATA.people`, `LAB_DATA.publications`, `LAB_DATA.research`, `LAB_DATA.news`, etc.).
2. **Copy one existing `{ ... }` entry**, paste it right below (or at the top for newest-first items), and make sure there is a **comma `,`** between every item.
3. Replace only the text inside the quotes while keeping the exact field names unchanged.

Example pattern when adding a gallery photo:

```js
{
  src: "assets/gallery/neurips-poster-2026.webp",
  alt: "Lab students presenting a poster in front of the display board",
  caption: "Poster session at the annual ML conference.",
  visualKey: "poster" // Fallback graphic if the image path is mistyped
},
```

---

## How to Add Photos

1. **Compress before uploading** so pages load fast on campus Wi-Fi:
   - **Gallery photos:** Landscape `16:10` or `3:2`, ~`1200px` wide, `.webp` or `.jpg`, under **300 KB**.
   - **Profile portraits:** Square `1:1` (centered face), ~`600×600px`, `.webp` or `.jpg`, under **150 KB**.
2. **Use lowercase, hyphenated filenames with no spaces:**
   - Good: `assets/gallery/lab-retreat-2026.webp`
   - Avoid: `assets/gallery/Lab Retreat (1).JPG` (GitHub Pages is **case-sensitive** — `photo.JPG` and `photo.jpg` are treated as different files!)
3. **Update the `src` path in `data.js`** relative to the root folder (no leading `/` or `../`):
   - e.g., `src: "assets/gallery/lab-retreat-2026.webp"`
4. **Built-in fallback:** If a gallery filename is mistyped or missing, the site automatically displays a clean placeholder graphic instead of a broken image icon.

---

## Publishing Changes (Quick Git Workflow)

Every time you edit `data.js` or add photos:

```bash
git pull origin main
git add .
git commit -m "Add new lab member and gallery photos"
git push origin main
```

GitHub Pages automatically rebuilds and updates the live website within **1–2 minutes**.

*(For a quick one-line typo fix, you can also click `data.js` directly on GitHub.com → click the pencil **Edit** icon → **Commit changes**.)*

---

## Quick Customizations

- **Colors & footer:** Edit the CSS custom properties at the top of `style.css` (`:root` for Paper & Cobalt, `[data-theme="dark"]` for Midnight Policy, and `--footer-*` for the unified Midnight Slate footer).
- **Homepage title size:** Edit `.hero-lab-title` in `style.css`.
- **404 redirect path:** Near the bottom of `404.html`, set `SITE_BASE` to `"/your-repo-name/"` for a GitHub Pages project site, or `"/"` for an organization root site (`https://your-org.github.io/`) or custom domain.
- **RL Playground (`play/`):** Edit grid defaults, living cost, or default walls inside the `<script>` section of `play/index.html`.

---

## Troubleshooting

| Problem | Most Likely Cause & Fix |
|---|---|
| A page looks empty after editing `data.js` | Missing comma `,` or unclosed quote `"` in `data.js`. Open browser DevTools (`F12` → **Console**) to see the exact line number. |
| Photo works on Windows but breaks online | Case mismatch or spaces in filename. Match capitalization exactly (`photo.webp` ≠ `Photo.WEBP`). |
| Styles didn't update after editing `style.css` | Browser cached the old file. Press **`Ctrl + Shift + R`** to force reload. |
| `404.html` links point to the wrong folder | Check `SITE_BASE` in `404.html` matches your exact GitHub repository name (e.g. `"/ldl-website/"`). |