# Ki ki bodlano hoyeche

## Critical bug (aager version e)
1. **Mobile e page scroll-i hoto na** — `body { overflow: hidden }` chhilo. Fixed.
2. **Mobile e navigation menu chhilo na** — `.nav-links { display:none }` hoye jeto, kono replacement chhilo na. Notun hamburger menu.
3. **Horizontal overflow** — Home 398px, Credentials 552px (360px screen e). Fixed, sob page e overflow 0.
4. **`Public/` ar `Profile/` folder** — Windows e kaj korto, Linux hosting (Vercel/Netlify) e image ashto na ar `dist/` e jeto na. Shob `public/` e.
5. **Reduced-motion on thakle text invisible** (global `* {animation:none}` + `opacity:0` start). Fixed.
6. **Duplicate custom cursor** (CanvasBackground + CustomCursor dutoi chalto) + leaking `requestAnimationFrame`. Ekta cursor.
7. **About text desktop e clip hoto** (fixed row height). Fixed.
8. **Featured project description clip hoto** (`height: 84px`). Fixed.
9. **Modal** — Esc kaj korto na, scroll lock Lenis er sathe kaj korto na, focus management chhilo na. Notun `lockScroll()`, Esc, focus return.
10. **Nested `<main>`** (App ar Contact dutoi). Fixed.
11. **`localStorage` page state** — back button / refresh / share link kaj korto na. Ekhon hash routing (`/#projects`).
12. **Craft globe** prottek frame e React `setState` (60 re-render/sec). Ekhon ref diye direct DOM update; screen er baire gele pause.
13. **Canvas background** 80 particle + `shadowBlur` (phone e lag). Responsive particle count, DPR-aware, tab hidden hole pause.

## Mobile / touch
- Hover-only features (flip card, education photo, location card, growth cards) ekhon tap/focus diyeo kaj kore.
- GitHub heatmap phone e shudhu last ~26 week (aager moto 1px square hoto na).
- Touch targets 44px+, iOS input zoom bondho (16px), safe-area support, `100dvh`.

## Performance
- Page gulo lazy-load (code splitting): first load JS ~30KB (aager shob ekshathe).
- Images WebP e convert: profile 1.3MB → 26KB, school/college/Dhaka ~620KB → ~220KB.
- Fonts: 5 ta request → 1 ta (HTML e).
- Emoji/CDN icon (simpleicons, devicon) → bundled react-icons (offline-safe, fast).
- Unsplash background (location card) → pure CSS.

## Content / professionalism
- Fake "SHA-256 verified / 100% validated / security clearance" text remove kora hoyeche (recruiter dekhle unprofessional).
- Fake random GitHub graph + "465 contributions" → real data (`githubUsername` dile) othoba shudhu decorative graph, kono fake number nei.
- Dead `href="#"` buttons ekhon automatically hide hoy.
- Contact form: `formEndpoint` dile (Formspree) shorashori inbox e jabe; na dile mailto fallback.
- `<title>` per page, meta description, Open Graph, favicon, skip-link, ARIA, focus ring.
- "Experiences" card (khali chhilo) → real Experience & Training timeline.
- Footer e naam (aage shudhu "Portfolio").

## Tomar ja korte hobe (TODO)
1. `src/data/site.js` — real email, social links, `githubUsername`.
2. `src/data/projects.js` — **PassVault, VulnBurn, FundFlow … shob placeholder.** Nijer real project dao.
3. `src/data/credentials.js` — certificate er photo.
4. `public/resume.pdf` — resume rakho.
5. Contact page er "Working with clients worldwide" / "Free project consultation" — sotti na hole `Contact.jsx` e edit koro.
6. (Optional) `public/og-image.png` (1200×630) — link share korle preview ashbe.
