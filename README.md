# Venkata Chandu Marasu — Developer Portfolio

A premium, editorial-style portfolio for **Venkata Chandu Marasu**, Full Stack Developer and AI/ML enthusiast. Built with React, Vite, Tailwind CSS v4, Framer Motion, and Lucide React.

The design pairs a near-black canvas and acid-lime accent with oversized display typography, an italic serif accent, and a quiet technical layer of mono labels. All artwork — including the project covers and portrait treatment — is original and rendered in CSS/JSX rather than copied from a template.

---

## Quick start

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build → dist/
npm run preview   # preview the production build
```

**Requirements:** Node.js 20.19+ (Node 22 LTS recommended) and npm.

---

## Before you publish — checklist

The site is production-ready in structure, but some content is intentionally generic. Replace the following before sharing it publicly.

### 1. Personal details

Edit [`src/data/portfolio.js`](src/data/portfolio.js):

- `profile.name`, `profile.shortName`, `profile.role`, `profile.roleShort`
- `profile.email` — used by the contact form, footer, copy button, and socials
- `profile.github` / `profile.githubHandle`
- `profile.linkedin` / `profile.linkedinHandle`
- `profile.availability`

The values currently in the file are **placeholders**. They are not verified contact details.

### 2. Profile photo

Add a portrait to `public/` (for example `public/portrait.webp`) and set:

```js
photo: "/portrait.webp",
```

Recommended: a 4:5 portrait, at least 800 × 1000 px, WebP or AVIF, under ~200 KB. The card renders a monogram placeholder while `photo` is empty.

### 3. SEO and sharing metadata

Edit [`index.html`](index.html):

- `<link rel="canonical">`
- `og:url`, `og:image`, `twitter:image`
- the JSON-LD `Person` block (`url`, `email`, `sameAs`)
- the `<title>` and descriptions if your positioning changes

Update the domain in:

- `public/robots.txt`
- `public/sitemap.xml`

The included `public/og-image.png` (1200 × 630) and `public/apple-touch-icon.png` use the current name and brand. Regenerate them if you change the name or visual identity.

### 4. Projects

Edit the `projects` array in `src/data/portfolio.js`.

Each project supports:

```js
{
  id, index, title, category, description,
  tech: [],
  features: [],        // optional feature list on the featured card
  cover: "cortex",     // cortex | pulse | aether
  status: "Concept build",
  featured: true,      // one large card; others render as half cards
  github: "...",
  demo: "...",
}
```

**Important:** the three projects are currently presented as **concept builds**, with GitHub links pointing to the profile and Live Demo links pointing to `#contact`. Replace these with real repository and demo URLs when available, or keep the concept framing and remove the placeholder actions. Do not imply shipped client work that does not exist.

### 5. Journey / experience

The timeline in `src/data/portfolio.js` deliberately avoids invented metrics. Items include honest placeholders such as “Details pending” and “Verification pending”.

Replace or remove entries as facts are confirmed:

- degree name, institution, dates
- hackathons and results
- open-source contributions
- achievements and certifications

### 6. Services

Edit the `services` array to match what you actually offer. The first service is visually featured; set `featured: true` on a different item if needed.

### 7. Contact form behaviour

The form does **not** store data. On submit it builds a `mailto:` link and opens the visitor's email app, then shows a “Your message is ready.” confirmation. This keeps the site backend-free and privacy-friendly.

If you want submissions delivered without opening an email client, connect the form to a service such as Formspree, Resend, or a small serverless endpoint. Keep the existing labels, focus states, and status messaging.

---

## Customisation

### Colours, fonts, and global styles

All design tokens live in [`src/index.css`](src/index.css) under `@theme`:

| Token | Value | Use |
| --- | --- | --- |
| `--color-night` | `#060806` | Page background |
| `--color-surface` | `#0b0e0a` | Section surfaces |
| `--color-panel` | `#10140f` | Raised panels |
| `--color-ink` | `#f1f4e9` | Primary text |
| `--color-muted` | `#98a18f` | Secondary text |
| `--color-lime` | `#c9ff4d` | Primary accent |
| `--color-violet` | `#b9a3ff` | Secondary accent |
| `--color-peach` | `#ffb48a` | Warm accent |

Fonts are loaded in `index.html` from Google Fonts:

- **Space Grotesk** — display / headings
- **Instrument Serif** — italic editorial accent
- **Inter** — body copy
- **JetBrains Mono** — labels, metadata, technical details

### Navigation and section order

- Section order: [`src/App.jsx`](src/App.jsx)
- Nav links and footer links: `navLinks` / `footerLinks` in `src/data/portfolio.js`
- Active-section highlighting: `src/components/layout/Navbar.jsx`

### Animations and motion

- Scroll reveals and masked line reveals: `src/components/ui/Reveal.jsx`
- Hero parallax: `src/components/sections/Hero.jsx`
- Cursor and magnetic hover effects: `src/components/layout/CustomCursor.jsx`, `src/components/ui/SpotlightCard.jsx`
- Global `prefers-reduced-motion` handling: `src/index.css`

The custom cursor is desktop-only and automatically disabled for coarse pointers and reduced-motion users.

---

## Project structure

```text
.
├─ index.html                 # SEO, fonts, JSON-LD, root mount
├─ public/
│  ├─ favicon.svg
│  ├─ apple-touch-icon.png
│  ├─ og-image.png
│  ├─ robots.txt
│  └─ sitemap.xml
├─ src/
│  ├─ App.jsx                 # Page composition
│  ├─ main.jsx
│  ├─ index.css               # Tailwind theme, tokens, utilities, motion CSS
│  ├─ data/
│  │  └─ portfolio.js         # All editable content
│  └─ components/
│     ├─ layout/              # Navbar, Footer, BackgroundFX, cursor, scroll progress
│     ├─ sections/            # Hero, About, Skills, Projects, Experience, Services, Contact
│     └─ ui/                  # Reveal, SectionHeading, ProfileCard, ProjectCover, Logo, etc.
└─ vite.config.js
```

---

## Accessibility

- Semantic landmarks, one `h1`, labelled sections, and a skip link
- Keyboard-accessible mobile menu with focus management, Escape handling, and `inert` background content
- Visible focus rings on interactive elements
- `aria-live` status messages for the contact form and copy-email action
- Decorative artwork hidden from assistive technology
- Custom cursor disabled for touch and reduced-motion users
- Colour palette tuned for contrast on the dark surface

Automated checks were run with axe-core at desktop and mobile widths; no WCAG A/AA violations were reported. Colour contrast was also reviewed manually for the custom dark surfaces. Automated tooling cannot catch every issue, so re-test after changing content, colours, or layout.

---

## Performance notes

- Single-page static build; no backend or database.
- Project covers are CSS/JSX, so there are no large screenshot assets to download.
- Only the optional hero portrait is an image; it is loaded eagerly because it appears above the fold. Use a compressed WebP/AVIF at the recommended size.
- Production output is minified and bundled by Vite, and can be deployed to any static host.

If you add heavy images or additional libraries, re-check the bundle size and use responsive images.

---

## Deployment

### Vercel / Netlify

- Build command: `npm run build`
- Output directory: `dist`

### GitHub Pages

Set a base path in `vite.config.js` if the site is served from a repository subpath:

```js
export default defineConfig({
  base: "/your-repo-name/",
  plugins: [react(), tailwindcss()],
});
```

Then update canonical and social URLs to the deployed domain.

---

## Content integrity

This portfolio intentionally avoids fabricated employers, metrics, testimonials, and client logos. The timeline uses placeholders until details are verified. Keep that standard when editing: a smaller, honest portfolio reads as more premium than an inflated one.

---

## Built with

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://motion.dev/)
- [Lucide React](https://lucide.dev/)
#   p o r t f o l i o - t e s t  
 #   p o r t f o l i o - t e s t  
 