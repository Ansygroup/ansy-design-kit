# Brand marks

Five template pages, four brands. Every mark is one symbol plus an outlined wordmark, drawn as SVG and inlined into the page so it inherits `currentColor` (no icon font, no extra request, ~1-3 KB each).

| Template page | Brand | Symbol | Wordmark | Lockup |
| --- | --- | --- | --- | --- |
| `templates/dental-clinic/` | Northgate Dental Studio | `northgate-symbol.svg` | `northgate-wordmark.svg` | `northgate-lockup.svg` |
| `apps/dental-react/` (React port, same brand) | Northgate Dental Studio | `northgate-symbol.svg` | `northgate-wordmark.svg` | `northgate-lockup.svg` |
| `templates/bakery/` | Ember & Rye | `ember-rye-symbol.svg` | `ember-rye-wordmark.svg` | `ember-rye-lockup.svg` |
| `templates/bakery-ar/` | إمبر آند راي | `ember-rye-symbol.svg` | `ember-rye-ar-wordmark.svg` | `ember-rye-ar-lockup.svg` |
| `templates/law-firm/` | Halloran & Pike | `halloran-pike-symbol.svg` | `halloran-pike-wordmark.svg` | `halloran-pike-lockup.svg` |

Guidelines sheets: `brand/northgate.html`, `brand/ember.html`, `brand/ember-ar.html`, `brand/halloran.html` (live at `/brand/<slug>.html`). Each sheet covers the mark, clear space, minimum size, the palette with hex values, and the type pairing.

## How the files are built

- Symbols are drawn on a 256 × 256 grid, single path, `fill-rule="evenodd"` so counters stay open at small sizes.
- Wordmarks are outlined from the template's display face with fontTools and exported as a single path, so they never depend on a font loading. The Arabic wordmark is shaped with HarfBuzz before outlining, which keeps the joins and the right-to-left order correct.
- Lockups place the symbol at 176 units and the wordmark at a 54-unit cap height, 44 units apart. The Arabic lockup mirrors this: symbol on the right, wordmark to its left.
- All three are black-only; the pages colour them with `currentColor`. No gradients, no shadows, no thin strokes below 3 units at 24 px.

## Rules

- Clear space is half the symbol height on every side.
- The lockup never goes below 120 px wide; below that use the symbol alone at 24 px or larger.
- Do not recolour the symbol outside the brand palette, stretch it, add effects, or set the name in a third typeface.
- The names and businesses are fictional. Nothing here is a real trademark.
