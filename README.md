# Jakub Tuchscher — Mechanical Engineering Portfolio

A clean, zero-build static portfolio site designed for **GitHub Pages** (`https://<your-username>.github.io`). No Node.js, bundlers, or build steps are required — just HTML, CSS, and vanilla JavaScript.

## Folder Structure

```text
.
├── index.html               # Main page layout and semantic sections
├── css/
│   └── styles.css           # Light/dark engineering theme, layout, and modal styles
├── js/
│   ├── portfolio-data.js    # Editable profile, projects, skills, and timeline data
│   └── main.js              # Rendering, filtering, theme toggle, modal, and SVG schematics
├── assets/
│   ├── projects/            # Drop your CAD renders, prototype photos, and FEA plots here
│   └── cv/                  # Drop your CV PDF here (e.g. Jakub-Tuchscher-CV.pdf)
├── .nojekyll                # Disables Jekyll processing on GitHub Pages
└── .gitignore               # Ignores OS/editor junk files
```

## Editing Your Content

Almost everything you need to personalize lives in [`js/portfolio-data.js`](js/portfolio-data.js):

1. **Profile & Contact:** Update `name`, `role`, `status`, `headline`, `summary`, `email`, `linkedin`, and `github`.
2. **Hero Title Block:** Update the `titleBlock` rows (`DEGREE`, `FOCUS`, `CAD TOOLS`, `ANALYSIS`, `STATUS`).
3. **Projects:** Replace the 4 starter entries (`isSample: true`) with your own coursework, lab, student team, or personal builds. Set `isSample: false` (or remove it) once you replace an entry.
4. **Skills & Timeline:** Update `skillGroups` and `timeline` with your real software stack, degree details, and experience.

## Adding Project Images & Your CV

- **Project images:** Place PNG/JPG/WebP renders in `assets/projects/`, then set the project's `image` path in `js/portfolio-data.js` (for example: `"assets/projects/gearbox-render.png"`). If `image` is left empty (`""`), the site automatically shows a crisp vector CAD schematic.
- **CV PDF:** Place your PDF in `assets/cv/` (for example: `assets/cv/Jakub-Tuchscher-CV.pdf`), then set `cvUrl: "assets/cv/Jakub-Tuchscher-CV.pdf"` in `js/portfolio-data.js`. When `cvUrl` is empty, the header button safely jumps to the Background & CV section instead of showing a broken link.

## Previewing Locally

Double-click `index.html` to open it directly in your browser. All scripts load cleanly over `file://` with no local server required.

## Publishing & Updating on GitHub Pages

Once your `<your-username>.github.io` repository is connected as `origin`, push updates with:

```powershell
git add .
git commit -m "Update portfolio projects"
git push
```

GitHub Pages automatically rebuilds and publishes changes within a minute or two.
