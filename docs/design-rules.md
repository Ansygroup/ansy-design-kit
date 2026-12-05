# Seven rules for design that reads expensive

Written after building the Marcus Vane page from a full single-file spec. Every rule below is
something that spec did and our templates do not. Each one is checkable by measurement, so it is a
test, not a taste argument.

---

## 1. One accent colour, three jobs only

The accent is the surname, the small dots and rules, and the hover state. That is the whole list.
Everything else is a two-tone neutral ramp: one dark, one light, plus a muted grey.

Our templates currently use the accent for buttons, links, labels, icons, section backgrounds and
hover states at the same time. When the accent is everywhere it stops being an accent and becomes
the palette, and the page reads as a template with a colour slapped on it.

**Measure it:** count the elements that use the accent colour on one page. Three jobs, no more.
Everything else must be neutral.

## 2. A type ratio of about 26x, not 3x

The hero name is 28rem and the body is 1.0625rem. That is a 26x range between the largest and the
smallest type on the page. Template kits live inside 3x, because a 3x range is safe at every width
and safe is what makes them look alike.

The wide range is what creates hierarchy you can read from a thumbnail. It is also what forces
decisions: at 26x you cannot centre everything and hope.

**Measure it:** largest font size divided by smallest. Ours should reach 20x or more on a
template's own hero, with at least four distinct steps between them.

## 3. Motion by numbers per element, never one fade-up

The spec names a different timing for each class of element: 52ms between letters, 240ms between
the two hero lines, 90ms between heading lines, 110ms between stat cells, 120ms for the second
column of cards, 22ms between words in a quote, and an easing curve named for each.

A single "fade up on scroll" applied to everything is the clearest template tell there is. The eye
reads a sequence as designed and a uniform fade as automated.

**Measure it:** list every distinct (delay, duration, easing) triple used for entrance motion on a
page. Under four is a template. The Marcus Vane page uses eleven.

## 4. Author against one canvas

Every measurement is a proportion of a single design width, with the root font size driven by the
viewport. Nothing is allowed to fall back to a device default, so the page keeps its relationships
at every width instead of collapsing into "mobile styles".

**Measure it:** change the viewport width and check that the ratio between the hero and the body
text does not change. If the hierarchy flattens on a phone, the layout is using defaults.

## 5. Depth comes from overlap, not from shadows

The portrait covers the middle of the surname, so the name reads as texture behind the subject.
There is not one box-shadow on the page.

Cards, shadows and rounded panels are the vocabulary of a template. Overlap, occlusion and scale
are the vocabulary of an art-directed page.

**Measure it:** count box-shadows and card borders. Count elements that overlap another element
deliberately. The first number should be near zero and the second should be higher.

## 6. Line length is a design decision, in `ch`

Headings carry their own `max-width` in characters: 16ch, 14ch, 18ch. Body copy is capped at 44 to
46ch. That is why the lines break where the designer wanted, at every width.

Left to a container, a heading breaks wherever the column ends, and the ragged edge is what makes
a page feel assembled rather than composed.

**Measure it:** every text block that carries a heading or a paragraph of body copy should declare
a `max-width` in `ch`. No exceptions.

## 7. Choreograph the entrance against the load

The preloader counts to 100, fades, then wipes up over 650ms, and only then does scrolling unlock.
The hero reveal starts at a named baseline of 2500ms, so the entrance is timed against the load
rather than racing it. Section reveals fire once, at threshold 0, and never reverse.

A page that fades everything in at once on load shows its assets half-dressed and reads as
unfinished, no matter how good the assets are.

**Measure it:** the time from load to first meaningful motion, and whether the hero's first reveal
can happen before its images are decoded. If it can, the choreography is missing.

---

## Applying them

Order matters. Fix the accent count and the type ratio first, because those two change the page
more than any amount of motion. Then the per-element motion numbers. Then the canvas, the overlap,
the line lengths and the entrance.

Report changes as measurements before and after, never as adjectives.
