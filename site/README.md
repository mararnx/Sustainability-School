# Sustainability Scool — Landing Page

One-page static site. No build step required.

## Preview locally

```bash
python3 -m http.server 8173 -d site
```

Then open http://localhost:8173 (or in Claude Code, the `sscool-site` launch config does this automatically).

## Files

- `index.html` — all content (edit workshop cards, brands, copy here)
- `styles.css` — design system; brand colors are CSS variables at the top
- `main.js` — smooth scroll (Lenis), scroll reveals (GSAP ScrollTrigger), drag-to-scroll workshop rail
- `assets/logo_badge.png` — logo extracted at high resolution from the profile PDF cover
- `assets/img/` — web-optimized JPEGs generated from `../website-images-final/`
  - `hero_*` — hero collage chips (real photos, from the 4K set)
  - `ws_*` — workshop rail cards (`AI_*`-sourced topic images + real photos)
  - `gal_*` — "Real moments" gallery (real community photos)
  - `prod_*` — "From workshop to shelf" product grid (real participant products)
  - Three legacy files remain until better images exist (see flags in project notes):
    `07_water_filter_jul11.jpg`, `09_rumah_aman_donders_jul03.jpg`, `12_chocolate_bar_jun27.jpg`
  - Replaced originals were moved to `../image-archive/replaced-site-images/`

## Deploying

Upload the `site/` folder contents to any static host (Netlify, Vercel, GitHub Pages,
or shared hosting). Everything is relative-path, so it works from any subdirectory.

Libraries (GSAP, Lenis) load from the jsDelivr CDN; the page degrades gracefully
(all content visible, no animations) if the CDN is unreachable.
