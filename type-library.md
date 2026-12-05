# Type library

Nine Google Fonts pairings, grouped by the kind of business they suit. Every family is self-hosted in `assets/fonts/` as WOFF2, latin or arabic subset only, so no third-party font host sits on the critical path. A pair is chosen by name: link one file from `assets/css/type/` and the page picks up `--font-display`, `--font-text` and `--font-mono` from it.

```html
<link rel="stylesheet" href="/ansy-design-kit/assets/css/type/chambers-serif.css">
```

Every pair also answers to its name as an attribute, so a page that loads several pair files can switch with `data-type`:

```html
<html data-type="estate-quiet">
```

Weight column is the font bytes that pair actually downloads on a page (one subset per family, variable weights in a single file where Google offers them). The kit budget is 300 KB per page, and photography is the other half of it, so anything above about 120 kB of type leaves too little room.

| Pair | Families | Industry | Tone | Fonts | Used by | Why it fits |
| --- | --- | --- | --- | --- | --- | --- |
| `clinic-clean` | Instrument Serif + Geist | Clinics, dentists, physio, aesthetics | Calm, modern | 68 kB | dental-clinic, react/dental | A soft serif over a neutral grotesque reads as care rather than clinical cold, and the low-contrast text face keeps forms and prices easy to scan. |
| `chambers-serif` | Playfair Display + Manrope | Law firms, chambers, advisory | Authoritative | 71 kB | law-firm | High-contrast serif headlines carry authority, and a plain grotesque underneath keeps long paragraphs of legal copy readable. |
| `warm-editorial` | Fraunces + Geist | Bakeries, restaurants, cafes, food brands | Hand-made | 118 kB | bakery | Fraunces has a soft, slightly wonky serif and a true italic that feels printed rather than typed, which is what a bakery wants. |
| `estate-quiet` | Bodoni Moda + Karla | Real estate, interior studios, architects | Quiet luxury | 66 kB | — | A high-contrast didone says property the way a brochure does, and Karla keeps the small print warm instead of corporate. |
| `trades-solid` | Bricolage Grotesque + Inter | Trades, builders, electricians, installers | Sturdy, plain | 97 kB | — | Bricolage is a workhorse with an industrial edge; it holds up on a van door and on a phone, and Inter is the most legible small text there is. |
| `saas-precise` | Space Grotesk + Inter | SaaS, tools, dev products | Technical | 78 kB | — | A geometric display face with a technical edge over Inter, so the product looks built rather than marketed. |
| `clinic-clean-ar` | Almarai + IBM Plex Sans Arabic | العيادات وطب الأسنان | هادئ وحديث | 95 kB | — | المرعي بوزنه العريض يعطي عنواناً واثقاً وبسيطاً، وخط آي بي إم يقرأ بسهولة في الفقرات والأسعار. |
| `warm-editorial-ar` | Amiri + IBM Plex Sans Arabic | المخابز والمطاعم | يدوي ودافئ | 175 kB | bakery-ar | أميري خط نسخي بحس مطبوع، يناسب مخبزاً أكثر من أي خط حاسوب. |
| `chambers-serif-ar` | Noto Naskh Arabic + Almarai | المحاماة والاستشارات | رصين | 79 kB | — | النسخ العربي بوزنه العريض يعطي هيبة العنوان، والمرعي يبقي النص الطويل مرتباً وبسيطاً. |

## How to pick

- Read the industry column first, the tone column second. A clinic that wants to feel expensive still starts at `clinic-clean` and changes the palette, not the type.
- Do not mix pairs on one site. One display face, one text face, and the mono only for prices, times and numbers.
- Arabic pages use an Arabic pair, not an English one with Arabic text falling back. The Arabic pairs carry the same scale; only the leading differs, and `tokens.css` already handles that under `[dir="rtl"]`.

## Adding a pair

1. Add the family to `assets/fonts/` by pulling the Google CSS for the family and the subset you need.
2. Copy the nearest file in `assets/css/type/`, replace the `@font-face` blocks and the three variables.
3. Add a row to the table above with the reason it suits a kind of business, not a description of its letterforms.
