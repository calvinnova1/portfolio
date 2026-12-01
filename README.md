# ML Engineer Portfolio

A fast, accessible portfolio built with **Next.js (App Router)**, **React**, and plain CSS. All content lives in one file, so updating it never means touching components.

## Requirements

- Node.js 20 or newer
- npm (comes with Node)

## Install and run

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm run start
```

## Customize (everything is in `data/site.js`)

| What | Where in `data/site.js` |
| --- | --- |
| Name, role, SEO description, site URL, location, portrait | `site` |
| About statement, paragraphs, facts row | `about` |
| Projects and case studies | `projects` |
| Skills | `skills` |
| GitHub, LinkedIn, email, CV | `contact` |

### Still to fill in

- `site.url`: your deployed URL (used for SEO, sitemap and social previews).
- `site.location` and the "Based in" fact in `about.facts`: city and country.
- `site.portrait`: put a high-res portrait in `public/` (e.g. `public/portrait.jpg`) and set the path. It is shown in black and white. Leave it empty for the flat fallback hero.
- Project `thumbnail`s (16:10 images in `public/`), `github`/`demo` links and `caseStudy` write-ups.

Any link that is empty or still contains a placeholder (`your-`, `example.com`) is hidden or disabled, so nothing on the site points to a fake destination.

### Projects and case studies

Each project gets a row in the Work list and its own page at `/work/<slug>`:

```js
{
  slug: "fraud-detection",
  title: "Fraud Detection",
  description: "...",
  tech: ["Python", "Scikit-learn"],
  status: "completed",          // "planned" | "in-progress" | "completed"
  year: "2026",
  thumbnail: "/work/fraud.png", // or "" for a placeholder
  github: "https://github.com/you/fraud-detection",
  demo: "",
  caseStudy: {
    problem: "...",
    data: ["Source: ...", "Size: ...", "Cleaning: ..."], // string or list
    approach: "...",
    evaluation: "...",
    results: { columns: ["Model", "F1"], rows: [["Logistic regression", "0.81"]] },
    next: "...",
  },
}
```

Empty case-study fields are left off the page. If all of them are empty the page shows a short "write-up coming" note. Only add results you have actually measured.

### Colors and theme

Tokens live at the top of `app/globals.css`. Dark is the default; `[data-theme="light"]` overrides it. The visitor's choice is stored in `localStorage` and applied before paint.

## Project structure

```
app/
  layout.js            Metadata, Geist fonts, theme script, skip link
  page.js              Home page composition
  work/[slug]/page.js  Static case study pages
  globals.css          Design tokens and all styles
  robots.js, sitemap.js, icon.svg
components/
  Navbar.js            Pill nav, theme toggle, full-screen mobile menu
  Hero.js              Portrait (optional), name marquee, role, location pill
  About.js             Statement with scroll word reveal, facts row
  Playground.js        Canvas demo: linear regression and k-means in plain JS
  Projects.js          Work list with status filter
  ProjectCard.js       One numbered work row
  Skills.js  Contact.js  Footer.js
  ThemeToggle.js  Marquee.js  WordReveal.js  CopyButton.js  Thumb.js  Icons.js
data/site.js           All editable content
lib/links.js           Placeholder-link detection
public/                Static files (CV, portrait, thumbnails)
```

## Deploy

The easiest option is [Vercel](https://vercel.com): push the project to GitHub, import the repository, and deploy. Remember to set `site.url` in `data/site.js` to your final domain.

## Accessibility and performance notes

- Flat dark and light themes, visible focus rings, skip-to-content link.
- Mobile menu is a keyboard-operable dialog that closes on `Escape` and returns focus.
- The marquee, word reveal and hover effects are disabled under `prefers-reduced-motion`.
- The playground canvas has a live text summary of the current model for screen readers.
