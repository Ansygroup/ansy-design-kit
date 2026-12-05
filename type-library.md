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
| `estate-quiet-ar` | Amiri + Almarai | العقارات والاستوديوهات المعمارية | فخامة هادئة | 152 kB | — | أميري بتباينه العالي يعطي العنوان فخامة الورق المطبوع، والمرعي يبقي التفاصيل الصغيرة دافئة وواضحة. |
| `trades-solid-ar` | Almarai + IBM Plex Sans Arabic | الحرف والمقاولات والتركيبات | صلب وواضح | 96 kB | — | المرعي بوزنه العريض عنوان صلب يُقرأ من مسافة، وخط آي بي إم يحمل الأسعار والتفاصيل بدون زخرفة. |
| `saas-precise-ar` | Readex Pro | البرمجيات والأدوات التقنية | تقني | 63 kB | — | ريدكس برو هندسي بلا حواف زائدة، عربي ولاتيني من العائلة نفسها فيبقى السطر المختلط بلا كسر. |

## How to pick

- Read the industry column first, the tone column second. A clinic that wants to feel expensive still starts at `clinic-clean` and changes the palette, not the type.
- Do not mix pairs on one site. One display face, one text face, and the mono only for prices, times and numbers.
- Arabic pages use an Arabic pair, not an English one with Arabic text falling back. The Arabic pairs carry the same scale; only the leading differs, and `tokens.css` already handles that under `[dir="rtl"]`.

## Adding a pair

1. Add the family to `assets/fonts/` by pulling the Google CSS for the family and the subset you need.
2. Copy the nearest file in `assets/css/type/`, replace the `@font-face` blocks and the three variables.
3. Add a row to the table above with the reason it suits a kind of business, not a description of its letterforms.

## Arabic pairings

Arabic is not the Latin pair with its families swapped for something that happens to have Arabic glyphs. The Arabic face is picked for the same job the Latin face does, and the two are then tuned against each other: same optical weight at the same size, the same amount of contrast, the same voice. The Arabic pair carries the same scale as its Latin partner; only the leading differs, and `tokens.css` already handles that under `[dir="rtl"]`.

| Latin pair | Arabic pair | Arabic families | Industry | Pairs with | Why this Arabic face |
| --- | --- | --- | --- | --- | --- |
| `clinic-clean` | `clinic-clean-ar` | Almarai (display) + IBM Plex Sans Arabic (text) | Clinics, dentists, physio | Instrument Serif + Geist | Warm humanist sans for clinics and food: Almarai's heavy weight gives a calm, confident headline the way Instrument Serif does in Latin, and IBM Plex Sans Arabic keeps a price list as plain as Geist does. |
| `chambers-serif` | `chambers-serif-ar` | Noto Naskh Arabic (display) + Almarai (text) | Law firms, chambers, finance | Playfair Display + Manrope | High-contrast serif for law and finance: Naskh is the Arabic book hand, and its bold weight carries the same authority as Playfair's thick and thin, while Almarai keeps long clauses orderly. |
| `warm-editorial` | `warm-editorial-ar` | Amiri (display) + IBM Plex Sans Arabic (text) | Bakeries, restaurants, food | Fraunces + Geist | Warm humanist sans for food: Amiri's printed, faintly calligraphic Naskh does what Fraunces' wonky serif does, and reads handmade rather than typeset. |
| `estate-quiet` | `estate-quiet-ar` | Amiri (display) + Almarai (text) | Real estate, interiors, architecture | Bodoni Moda + Karla | High-contrast serif for property and finance: Amiri at regular weight has the didone's thin-thick drama without the decoration, and Almarai keeps the small print warm instead of corporate. |
| `trades-solid` | `trades-solid-ar` | Almarai (display) + IBM Plex Sans Arabic (text) | Trades, builders, installers | Bricolage Grotesque + Inter | A sturdy geometric sans for trades: Almarai's bold reads at a distance like Bricolage on a van door, and IBM Plex Sans Arabic is the most legible small text in the Arabic set. |
| `saas-precise` | `saas-precise-ar` | Readex Pro (display and text) | SaaS, tools, dev products | Space Grotesk + Inter | Geometric sans for SaaS and automotive: Readex Pro is built on the same skeleton in Arabic and Latin, so a headline mixing both scripts does not break, and it keeps Space Grotesk's technical edge. |

Which pair each shipped page uses: `dental-clinic` and `react/dental` use `clinic-clean` (Latin only; `clinic-clean-ar` is its Arabic partner), `bakery` uses `warm-editorial`, `bakery-ar` uses `warm-editorial-ar`, `law-firm` uses `chambers-serif`. `estate-quiet`, `trades-solid` and `saas-precise` have no shipped template yet and are ready for the next three builds, each with its Arabic partner.

Every pairing is rendered side by side, Arabic and Latin, on `type-specimen.html`.

## Thmanyah (خط ثمانية): do not embed

The Thmanyah typeface (font.thmanyah.com) is free for personal and commercial use, including websites, logos and branding. Its licence also prohibits redistributing, uploading, hosting or making the font files available for download, and names web embedding as a way of exposing those files.

So, for this kit and anything built with it:

- No Thmanyah `.woff2`, `.otf` or `.ttf` in this repo, on any site, or on any CDN.
- No `@font-face` for it, and no entry for it in this type library.
- The only permitted use is display and identity work rendered to images: logos, wordmarks, social cards, headline images. The image ships; the font file never does.

If a project needs Thmanyah on the web, that is a licensing conversation with Thmanyah, not a technical decision.
