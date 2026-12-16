# Sawyer Wright — Portfolio

Plain HTML, CSS and a little JavaScript. No build step.

## Structure
```
index.html              Home
ux/index.html           UX Projects
ux/commonplace.html     CommonPlace case study
ux/sailing.html         Sailing Site case study
marketing/index.html    Marketing ("Page in Progress")
play/index.html         Play ("Page in Progress")
css/main.css            The one stylesheet pages link to (imports the rest)
css/tokens.css          Colors, fonts, sizes from Figma — edit these first
css/base.css            Reset + global styles
css/components.css      Reusable pieces (nav, footer, button, project card…)
css/pages.css           Page-specific layout
components/site-nav.js     <site-nav>
components/site-footer.js  <site-footer>
components/site-toolbox.js <site-toolbox>  (edit the tools list here)
components/ux-projects.js  <ux-projects>   (edit the project list here)
components/case-study-preview.js  <case-study-preview study="…">  (title + summary box for each study)
assets/                 Web-ready images (what the site uses)
originals/              Full-size source images — local only, ignored by git
```

## Preview locally
Install the **Live Server** extension in VSCode, open this folder, then click **Go Live**.
Links start with `/`, so open the site through Live Server, not by double-clicking the HTML file.

## Assets
Images are sized to 2x their display size. Keep full-size versions in `originals/`.

| File | Figma layer | Format |
|---|---|---|
| `assets/logo.svg` | Nav bar → Logo (cat) | SVG |
| `assets/title.svg` | Pages → "Title graphic - svg" frame | SVG |
| `assets/star.svg` | Home → My Toolbox → Star 13 | SVG |
| `assets/headshot.jpg` | Home → Headshot | JPG, 582px wide |
| `assets/projects/sailing-thumbnail.webp` | sailing-thumbnail | WebP, 1250 × 960 |
| `assets/projects/commonplace-thumbnail.webp` | commonplace-thumbnail | WebP, 1250 × 960 |
| `assets/projects/*-hover.webp` | hover versions of the thumbnails | WebP, 1250 × 960 |
| `assets/tools/figma.png` … `indesign.png` | each tool icon | PNG, 160px wide |
| `assets/resume.pdf` | your resume | PDF |
| `assets/commonplace/*.webp` | CommonPlace case study images | WebP, up to 2160px wide |
| `assets/sailing/*.webp` | Sailing Site case study images | WebP, up to 2160px wide |
| `assets/commonplace/demo.mp4` | CommonPlace demo video | MP4, 720 × 1280 |

## Making a new case study
1. Add the study's preview info to `components/case-study-preview.js`.
2. Copy `ux/commonplace.html`, change the `study="…"` attribute, title and description.
3. Keep, delete, reorder or duplicate the `<section class="cs-section">` blocks.
   - Highlight words in lavender with `<mark>…</mark>`.
   - Bold without lavender: `<strong>…</strong>`. Bulleted lists: `<ul>`.
   - Lavender subheadings: `<h3>`. Research-style findings: wrap the text in `class="cs-text cs-findings"`.
   - Full-width image: an `<img>` right inside the section. Centered or side-by-side images: put them in `<div class="cs-media">` with a `width`.
4. Put images in `assets/<study>/` and add the study to `components/ux-projects.js`.

