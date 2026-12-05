# Ansy Design Kit

A shared design system for Ansy Group client sites, and three complete page templates built from it: a dental clinic, a bakery (English and Arabic), and a law firm.

The point of the kit is that a client page stops looking like a theme. One type scale, one spacing rhythm, two radii, three palettes, and a small motion layer do the work. Nothing is a framework, nothing is a paid library, and every page loads in a couple of seconds on a phone.

## Live templates

Live on GitHub Pages:

| Template | Palette | Language | Live URL |
| --- | --- | --- | --- |
| Dental clinic | Clean clinical | English, LTR | https://ansygroup.github.io/ansy-design-kit/templates/dental-clinic/ |
| Bakery | Warm editorial | English, LTR | https://ansygroup.github.io/ansy-design-kit/templates/bakery/ |
| Bakery — العربية | Warm editorial | Arabic, RTL | https://ansygroup.github.io/ansy-design-kit/templates/bakery-ar/ |
| Law firm | Dark cinematic | English, LTR | https://ansygroup.github.io/ansy-design-kit/templates/law-firm/ |
| Dental clinic - React + Tailwind | Clean clinical | English, LTR | https://ansygroup.github.io/ansy-design-kit/react/dental/ |

Kit index: https://ansygroup.github.io/ansy-design-kit/

## What is in the box

```
assets/css/tokens.css     type scale, space, radii, shadows, motion, 3 palettes, Arabic stack
assets/css/base.css       reset, layout, components (buttons, cards, marquee, header, forms)
assets/js/motion.js       reveal, stagger, parallax, magnetic buttons, reactive media, progress, header state
assets/img/               WebP photography at 320/480/640/800/1200/1600, served by srcset
assets/css/type/          nine named type pairs, one file each, chosen by name
type-library.md           the pairs, the industry each suits, and why
templates/                four complete pages, each with its own composition CSS in <head>
unslop-checklist.md       the ten passes every page must survive
prompt-pack.md            image briefs and copy briefs so any agent can match the kit
CREDITS.md                photographers, photo pages and licence
```

## Use it on a new client page

1. Copy `assets/css/tokens.css`, `assets/css/base.css` and `assets/js/motion.js`.
2. Set the palette on `<body data-theme="warm|cinematic|clinical">`. Warm editorial is the default and needs no attribute.
3. Build the page from the components in `base.css`: `.wrap`, `.section`, `.grid`, `.eyebrow`, `.display-*`, `.btn`, `.card`, `.figure`, `.marquee`.
4. Add motion by attribute, never by writing new keyframes:
   - `data-reveal` on anything that should enter on scroll (`data-reveal="fade"` or `"scale"` for variants)
   - `data-reveal-mask` for images that wipe in from the bottom
   - `data-stagger="80"` on a parent, to delay its revealed children by 80ms each
   - `data-parallax="0.12"` for a slow drifting layer
   - `data-magnetic="8"` on a primary button
   - `data-header` on the sticky header
   - `data-scroll` on a media block for scroll-linked movement (CSS `animation-timeline: view()`, no JS)
   - `data-reactive` on a hero or gallery figure so the image shifts with the pointer
   - `<div class="progress" data-progress>` once per page, the accent reading bar
   - `data-tilt` on a card so it leans toward the cursor
   - `data-spotlight` on a section for a warm pool of light that follows the pointer
   - `data-wipe` on an image for a clip-path wipe driven by scroll

   Everything degrades: `prefers-reduced-motion` turns all of it off, and the scroll-linked layer sits behind `@supports (animation-timeline: view())`.
5. Run the [unslop checklist](unslop-checklist.md) before you show it to anyone.

## Tokens, briefly

- **Type** — fluid `clamp()` scale, `--step--2` to `--step-6` (ratio ≈1.28 at desktop). Display type is set at `--leading-display` and `--tracking-display`; body copy at `--leading-body` with `--measure` for line length.
- **Space** — 4/8pt rhythm from `--space-3xs` to `--space-3xl`, plus `--section-y` for section padding and `--gutter` for page edges. Three registers only: tight (within a component), normal (between blocks), large (between sections).
- **Radii** — two: `--radius-xs` (2px) and `--radius-s` (6px), plus `--radius-pill` for buttons. Nothing in between, so nothing looks accidental.
- **Elevation** — `--shadow-1` for cards that sit on a surface, `--shadow-2` for things that float. Most surfaces use a hairline `--line` instead of a shadow.
- **Motion** — `--ease-out`, `--ease-in-out`, `--dur-1`…`--dur-4`.

## RTL and Arabic

Every layout rule uses logical properties (`margin-inline`, `inset-inline-start`, `border-inline-start`, `padding-block`), so an Arabic page mirrors without a second stylesheet. On top of that:

- Set `<html lang="ar" dir="rtl">`. The tokens file swaps the stack to Amiri (display) and IBM Plex Sans Arabic (text), raises `--leading-body` to 1.85 and `--leading-display` to 1.24, and zeroes letter-spacing and text-transform, which break Arabic.
- Icons that point somewhere carry `.icon--directional`; base.css mirrors them with `transform: scaleX(-1)` under `dir="rtl"`.
- The marquee reverses direction under RTL.
- Wrap times, prices and Latin fragments in `<span dir="ltr">` so bidi does not reorder them mid-sentence.
- Arabic headings are set at weight 700 (Amiri at 400 disappears at display size); body copy stays at 400.

`templates/bakery-ar/` is the bakery page delivered in Arabic. Same photographs, same structure, mirrored, with Gulf-market copy and AED prices.

## Performance and accessibility

- No framework, no build step, no paid libraries. `motion.js` is ~4.6KB uncompressed.
- Images come from the Unsplash CDN with explicit `width`/`height` (no layout shift), `srcset` where the crop matters, `loading="lazy"` below the fold and `fetchpriority="high"` on the hero.
- Two font families per page, `display=swap`, preconnected.
- `prefers-reduced-motion: reduce` turns off reveals, parallax, marquee, hover transforms and the hero entrance, and leaves a static page.
- Semantic landmarks, one `h1` per page, a skip link, visible focus rings, and body contrast above 4.5:1 in all three palettes.

## Editing the kit

Change a token, and all four templates follow. If a template needs a value the tokens do not have, add it to `tokens.css` rather than hard-coding it in the page: that is the whole point of the kit.

## React + Tailwind build

The dental template is also built as React + Tailwind, from the same tokens and the same copy:

- Live: https://ansygroup.github.io/ansy-design-kit/react/dental/
- Source: `apps/dental-react` (Vite, React, Tailwind v4). `src/index.css` imports `assets/css/tokens.css` and maps it into the Tailwind theme with `@theme inline`, so a token change moves both builds.
- Build: `cd apps/dental-react && npm install && npx vite build`, which writes the static export to `react/dental/`.

Motion is the same set of behaviours as components: `Reveal`, `MaskReveal`, `Magnetic`, `Parallax`, `Reactive` (pointer-reactive media) and `Progress` (scroll-linked reading bar) in `src/components/motion.jsx`.

React adds about 64 kB gzipped of runtime over the static build. It stays inside the 300 kB page budget once the WebP photography at displayed size is counted, but it is the heavier of the two. The static HTML stays the delivery format for client pages; React is the reference port for teams that want components.

## Weight and speed, measured

Measured on the deployed pages, not on the source. "Mobile" is the transfer a 390 px phone asks for; the browser picks the `srcset` step that fits the screen.

| Template | HTML+CSS+JS (gzip) | Images (phone) | Total transferred, phone | FCP (phone viewport) |
| --- | --- | --- | --- | --- |
| Dental clinic | 11 kB | 53 kB | 65 kB | see report |
| Bakery | 11 kB | 212 kB | 223 kB | see report |
| Bakery - العربية | 11 kB | 212 kB | 223 kB | see report |
| Law firm | 11 kB | 47 kB | 58 kB | see report |
| Dental clinic, React | 82 kB | 53 kB | 135 kB | see report |

Photography is the budget. Each photo is re-encoded to WebP at the width it is displayed at, and the hero preload carries the same `imagesrcset` so the browser never downloads two sizes of the same picture.

## Fonts

All type is self-hosted Google Fonts, latin or arabic subsets, chosen per industry in `type-library.md`. Thmanyah (خط ثمانية) is **not** embedded anywhere in this kit and must not be: its licence forbids redistributing or hosting the files, web embedding included. See the note in `type-library.md`.

## labs/marcus-vane

A single-file page built as a fidelity test of a written design spec, not our design. The layout,
copy, colours, timings and the imagery it loads belong to a third party; the images and video are
linked from that third party's public storage and are not stored in this repo. It exists to measure
what a fully specified prompt produces, and the findings from it are in `docs/design-rules.md`.
It is not for sale, not a template, and not part of the kit's offering.
