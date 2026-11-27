# ML Engineer Portfolio

A fast, accessible, dark-themed portfolio built with **Next.js (App Router)**, **React**, and plain CSS. All content lives in one file, so updating it never means touching components.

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
| Your name, SEO title/description, site URL | `site` |
| Hero text, badge, role chips | `hero` |
| About paragraphs and focus cards | `about` |
| Projects | `projects` |
| Skills | `skills` |
| GitHub, LinkedIn, email, resume | `contact` |

### 1. Replace the placeholders

- `site.name`: your real name (shown in the nav, footer, and page title).
- `site.url`: your deployed URL, used for SEO and social previews.
- `contact.linkedin` and `contact.email`: your real details.
- Resume: drop your PDF at `public/resume.pdf`.

Any link that is empty or still contains a placeholder (`your-`, `example.com`) is shown as a **disabled** button, so nothing on the site points to a fake destination. Once you enter a real URL, the button becomes a working link automatically.

### 2. Update a project

Each project is an object in the `projects` array:

```js
{
  title: "Fraud Detection",
  description: "...",
  tech: ["Python", "Scikit-learn"],
  status: "in-progress",                    // "planned" | "in-progress" | "completed"
  github: "https://github.com/you/fraud-detection",
  demo: "https://your-demo.example.org",    // or "" if there is no demo
  highlights: ["Your real, verified result here"],
}
```

- `status` controls the badge on the card.
- `highlights` is empty by default. Only add results (metrics, dataset size, etc.) once you have actually measured them.
- To add a project, copy an object into the array. To remove one, delete it.

### 3. Update skills

Edit the `skills` array: add, rename, or remove items inside any category, or add a whole new category. Skills are shown as plain tags with no percentage bars, so the page never implies a level of mastery you haven't claimed. Category `icon` options: `code`, `database`, `brain`, `wrench`, `server`.

### 4. Change colors

Open `app/globals.css` and edit the variables at the top (`--blue`, `--purple`, `--bg`, ...).

## Project structure

```
app/
  layout.js        SEO metadata, JSON-LD, fonts/skip link
  page.js          Page composition
  globals.css      Design tokens and all styles
  robots.js, sitemap.js, icon.svg
components/
  Navbar.js        Sticky nav + accessible mobile menu
  Hero.js  About.js  Projects.js  Skills.js  Contact.js  Footer.js
  ProjectCard.js   Reusable project card
  Reveal.js        Scroll-reveal wrapper (IntersectionObserver)
  SectionHeading.js  Icons.js
data/site.js       All editable content
lib/links.js       Placeholder-link detection
public/            Static files (put resume.pdf here)
```

## Deploy

The easiest option is [Vercel](https://vercel.com): push the project to GitHub, import the repository, and deploy. Remember to set `site.url` in `data/site.js` to your final domain.

## Accessibility and performance notes

- Dark theme with high-contrast text, visible focus rings, and a skip-to-content link.
- Mobile menu is keyboard-operable, closes on `Escape`, and exposes `aria-expanded`.
- Animations are subtle and are disabled for users with `prefers-reduced-motion`.
- No client-side JavaScript beyond the nav and scroll-reveal; everything else is server-rendered.
- Fonts use a system stack (Inter is used if installed), so there are no render-blocking font downloads.
