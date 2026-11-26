# Hannan Goljar — Portfolio (React + Vite)

Responsive (360px phone → 4K), accessible, fast. React 18 · Vite 5 · Framer Motion · Lenis.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # build ta local e dekhe nao
```

Deploy: `dist/` folder ta Vercel / Netlify / GitHub Pages e dilei hobe.
(Hash routing use kora hoyeche: `/#projects`, `/#contact` — tai alada server config lage na.)

## Nijer info bosanor jayga (shob ekhane)

| Ki bodlabe | Kon file |
|---|---|
| Email, resume, social links, GitHub username, form endpoint, location | `src/data/site.js` |
| Projects (**placeholder** — real project dao) | `src/data/projects.js` |
| Certificates / credentials | `src/data/credentials.js` |
| Experience timeline (home page) | `EXPERIENCE` in `src/data/site.js` |
| Skills / globe icons | `src/data/skills.jsx` |
| Resume PDF | `public/resume.pdf` |
| Project screenshots | `public/images/projects/` |
| Certificate photos | `public/certificates/` |

`public/` folder ta **lowercase** hote hobe (Linux server e `Public` kaj kore na).

## Structure

```
public/            static files (images, favicon, resume.pdf)
src/
  data/            site.js · projects.js · credentials.js · skills.jsx · socials.jsx
  hooks/           useHashPage.js   (routing)
  lib/             scroll.js        (Lenis + modal scroll-lock)
  components/      Nav · Hero · Experience · About · EducationAndSkills ·
                   Projects · Credentials · Craft · Contact · Footer · ...
  index.css        original base styles
  styles/responsive.css   all responsive + accessibility + mobile fixes
```

Responsive breakpoints: 1100 · 900 (tablet) · 720 (hamburger nav) · 640 (phone) · 400 (small phone).
