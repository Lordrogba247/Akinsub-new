# Akinsub Nigeria Limited — New Website

A new website for **Akinsub Nigeria Limited** (industrial engineering
contractor, Ibadan), built with **React + plain CSS** and reusing the
animation flow of the Adeyemi & Hart law firm demo: ten animation
techniques, zero animation libraries.

All copy, the logo and every photograph come from the existing Akinsub
repository (`Lordrogba247/Akinsub`). Images are referenced from that
repo via raw GitHub URLs (see `src/data.js`), so this repo contains no
binary files.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

```bash
npm run build    # production build into dist/
npm run lint     # oxlint
npm run preview  # preview the production build
```

## Pages

Real routes with per-page titles/meta: `/`, `/projects`, `/services`,
`/about`, `/downloads`, `/get-in-touch`. `vercel.json` rewrites deep
links to `index.html`, so shared links and refreshes on inner pages
work (the old site returned Vercel's 404 there).

## Animation map

| # | Technique | Where |
|---|-----------|-------|
| 01 | Exploded view | Project delivery layers separate on scroll (`ExplodedView.jsx`) |
| 02 | Before / after | Welding fit-up → finished pipework drag slider (`BeforeAfter.jsx`) |
| 03 | Liquid distortion | SVG displacement melts a site photo on hover (`LiquidDistortion.jsx`) |
| 04 | Venom button | Gooey CTA in the contact section (`VenomButton.jsx`) |
| 05 | Spiral gallery | 12 real project photos on a 3D helix (`SpiralGallery.jsx`) |
| 06 | Particle portrait | Crew welding, sampled into 12,000+ particles (`ParticlePortrait.jsx`) |
| 07 | Image accordion | The six services as expanding photo panels (`ImageAccordion.jsx`) |
| 08 | ASCII animation | Letter "A" in a character-wave field (`AsciiAnimation.jsx`) |
| 09 | 3D parallax | Layered hero over real pipework photography (`HeroParallax.jsx`) |
| 10 | Dither explosion | Akinsub logo in halftone dots, click to detonate (`DitherExplosion.jsx`) |

Plus: services marquee, trusted-by client strip (Olam Agri, BB Lomé
SA), count-up stats, scroll reveals, project lightbox, and an enquiry
form that composes an email to akinsubnigeria@gmail.com (no backend).

## Downloads

The four company documents (Work Manual, Health and Safety, Quality
Assurance, Company Policy) are listed with **Coming soon** buttons.
When the approved document links are ready, paste each URL into the
matching `url` field in `src/data.js` (`DOCUMENTS`) and the button
becomes a live download automatically.

## Customisation

- Content, contact details, services, documents: `src/data.js`
- Colours and fonts: CSS variables at the top of `src/index.css`
  (navy `#002868` / `#0a2a5e`, logo green, Outfit)
- Images: swap the raw GitHub URLs in `src/data.js` for local files
  or a CDN whenever convenient
