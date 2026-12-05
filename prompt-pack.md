# Prompt pack

Image briefs and copy briefs, so a page built from this kit looks like the kit even when someone else produces the assets.

## How to use it

1. Pick the template you are building from. Its palette and type scale are fixed; the briefs below only replace photography and words.
2. Run the image briefs in an image model (or hand them to a photographer). Ask for 2:3 or 4:5 crops and keep the same crop for every image in the page.
3. Run the copy briefs. Fill the brackets with the client's real details, never with placeholders.
4. Record every new photograph in `CREDITS.md` before the page goes live.

## Image briefs

Each brief is written for a model, but a photographer can shoot from it directly. Negative prompt for all of them: *no text, no logos, no watermark, no collage, no split screen, no lens flare, no HDR halos, no extra fingers, no stock-smile, no blue-purple grading.*

**Dental — hero (4:5, vertical)**
A modern dental treatment room, late morning, soft daylight from a tall window, one chair in the frame, muted teal and bone white, shallow depth of field, shot on a 35mm lens at f/2, calm and empty, no people. Grade: neutral, slightly warm highlights, no vignette.

**Dental — pricing section (3:2)**
A dentist in plain scrubs talking a seated patient through a printed treatment plan, both in profile, hands visible and calm, clinic background softly out of focus. Natural window light, 50mm at f/2.2. Grade: clean, cool whites, skin tones true.

**Dental — patient quote (4:3)**
A close portrait of a person in their thirties smiling naturally, looking just past the camera, neutral wall behind, window light from one side, 85mm at f/2. Grade: warm neutral, no beauty retouching.

**Bakery — hero (4:5 or 5:6)**
Three rustic sourdough loaves with seed crusts on a worn wooden bench, wheat stalks laid beside them, flour dust in the air caught by low morning light from the side, 35mm at f/2.8. Grade: warm, slightly desaturated, film-like grain.

**Bakery — story (3:4)**
A baker's hands and forearms holding a loaf straight out of the oven, apron and oven door in frame, steam visible, face out of frame, side light, 50mm at f/2. Grade: warm amber, deep shadows.

**Bakery — gallery (1:1 ×2, 4:5 ×1)**
A shelf of breads shot straight on, a loaf sliced open beside a bread knife, a woven basket of assorted loaves on a counter. Same lighting setup for all three: one window, one bounce card, no overheads. Grade: consistent with the hero.

**Law — hero background (16:9, dark)**
A wall of old law books on dark wooden shelves, shot low and slightly across, single warm lamp at the edge of frame, most of the frame in shadow. 35mm at f/2. Grade: very dark, gold highlights, no colour cast in the shadows. The page lays text over the left third: keep that area empty.

**Law — partner portrait (4:5)**
A portrait of a senior solicitor in a dark suit, seated, three-quarter turn, neutral expression, dark office background, single soft key light from camera left. 85mm at f/2. Grade: low saturation, slight warm tint, converted to near-monochrome by the page.

## Copy briefs

### Voice, by vertical

- **Dental** — calm, exact, faintly warm. Short sentences. Say the price and the waiting time. Never oversell comfort; prove it with a policy ("you can stop at any point with a raised hand").
- **Bakery** — plain, sensory, a little stubborn. Concrete times and quantities. No adjectives doing the work that a photograph should do.
- **Law** — quiet, certain, unshowy. No "we fight for you". State the process, the cost and the limits. Understatement reads as competence.

### Structure every page must have

1. Hero: one sentence that names what the business does and for whom, plus one primary action.
2. Proof strip or credentials immediately below the hero.
3. Three to four specific offers or services, each with a number (price, time, or outcome).
4. A process section: what happens, in order, including what it costs.
5. One human voice: a named client quote or a named staff member.
6. Objections answered: the three questions people actually ask before they buy.
7. Closing action with a phone number, an address and opening hours.

### Rules

- Every price on the page is real and current. If the client cannot confirm a price, write "from" or remove the number, never invent one.
- Every person named is a real person at the business, with their real credential.
- One primary call to action, repeated at most three times, always the same destination.
- No sentence may start with "Welcome". No paragraph may contain "quality", "passionate", "solutions" or "journey".
- Read the page aloud. If a line could belong to any business in the sector, cut it.

### Arabic copy brief

- Write in modern standard Arabic, Gulf register, not a translation of the English. Short sentences, no subordinate clauses stacked three deep.
- Keep the same structure and the same facts as the English page. Prices in the local currency, written with Western digits and the currency after the number (`21 د.إ`).
- No letter-spacing, no uppercase, no italics for emphasis; emphasis comes from weight and colour.
- Wrap times, prices and Latin fragments in `<span dir="ltr">` so bidi does not reorder them mid-sentence.
- Avoid machine-translation tells: "نحن نقدم خدمات عالية الجودة", "فريقنا من الخبراء", "رحلة العميل". Name the thing instead.
- Headings in Amiri at 700, body in IBM Plex Sans Arabic at 400 with 1.85 line height.

## Asset handover format

- Images: JPG, sRGB, longest edge 1600px, quality 80, named by slot (`dental-hero.jpg`), plus the photographer and licence line for `CREDITS.md`.
- Copy: one Markdown file per page, sections in page order, so the next agent can drop it in without guessing.
