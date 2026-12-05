# The unslop checklist

Ten passes. A page is not shown to a client until it survives all ten. Each line is checkable by looking at the page, not by opinion.

1. **Palette comes from the photograph, not from a UI kit.** One accent colour, used on no more than three kinds of thing (primary action, one label, one rule). No purple-to-blue gradient, no glass card over a blurred blob. *Check: cover the photos — the page should still read as one mood.*

2. **Two typefaces, one job each.** One display face, one text face. Display is at least 2.5× body size at the top of the page. Negative tracking on Latin display type, zero tracking on Arabic. Body line length 55–70 characters, never centred. *Check: nothing on the page uses a third family, and no paragraph is wider than the page's measure.*

3. **Space has three registers, not one.** Tight inside a component, normal between blocks, large between sections (≥4rem, usually 6–9rem). If every gap on the page is the same number, the page is a theme. *Check: measure three different gaps — they should differ by at least 2×.*

4. **Two radii.** `--radius-xs` for surfaces, `--radius-pill` for buttons. No 12–16px "friendly card" radius, no mix of 4/8/12/16. *Check: count the corner radii on screen; there should be two.*

5. **Elevation is a decision, not a default.** Structure comes from hairlines (`--line`), not from shadows on every card. One shadow only where something genuinely floats. *Check: squint — do the cards read as a grid of floating boxes? If yes, remove the shadows.*

6. **Copy contains specifics.** Real names, real prices, real hours, a real address, a real objection answered. No "Welcome to", no "We provide quality services", no "Lorem ipsum", no emoji standing in for an icon. *Check: read the page aloud — every sentence could only belong to this business.*

7. **Photography is real, credited and consistent.** Real photographs with photographer and licence recorded in `CREDITS.md`, crops that hold a consistent ratio, one visual idea per section, no "diverse team high-five" stock cliché. *Check: every image has a credit line, and no two images show the same idea.*

8. **Motion is purposeful and quiet.** At most three patterns on a page (reveal, parallax, magnetic), 180–900ms, ease-out, nothing bounces, only the marquee loops. `prefers-reduced-motion: reduce` leaves a fully readable static page. *Check: reload with reduced motion on — nothing disappears and nothing jumps.*

9. **One call to action.** Verb-first, same destination wherever it appears, at most three appearances per page. Everything else is a text link. *Check: list the buttons — they should all say the same thing and go to the same place.*

10. **Fast and clean on a phone.** No horizontal scroll at 390px, tap targets ≥44px, hero image preloaded with `width`/`height`, total JS under 10KB, no layout shift. *Check: load at 390px on a throttled connection and scroll the whole page once.*

## How the three templates pass

| # | Dental clinic | Bakery | Bakery — العربية | Law firm |
| --- | --- | --- | --- | --- |
| 1 | Teal accent from the clinic photography, on CTA, eyebrows, step numbers | Terracotta accent from the crust, on CTA, dots, sold-out tags | Same accent, same three uses | Gold accent on CTA, area numbers, one headline word |
| 2 | Geist display + Geist text, Instrument Serif italic for the quote only | Fraunces display + Geist text | Amiri display + IBM Plex Sans Arabic, tracking zeroed | Instrument Serif display + Geist text + Geist Mono labels |
| 3 | Section padding 4.5–8.5rem, block gaps 1.5rem, inline gaps 0.75rem | Same three registers | Same three registers | Same three registers |
| 4 | 2px surfaces, pill buttons | 2px surfaces, pill buttons | 2px surfaces, pill buttons | 2px surfaces, pill buttons |
| 5 | Hairline promises strip and price rows, one shadow on the floating slot card | Hairlines only, no shadows | Hairlines only, no shadows | Hairlines on areas and steps, no shadows |
| 6 | Real prices, GDC numbers, a named patient, opening hours | Prices, bake times, a named head baker, a real address | Gulf-market address, AED prices, Arabic voice | SRA number, named partners, stated fee policy |
| 7 | Three credited photos, one idea each | Five credited photos, one idea each | Same five, Arabic alt text | Two credited photos, one idea each |
| 8 | Hero scale-in, reveal, magnetic button | Reveal, mask wipe, marquee, magnetic | Same, mirrored marquee | Hero slow-in, reveal, magnetic |
| 9 | "Book an appointment" — header, hero, band | "Order for collection" — header, hero, form | "اطلب للاستلام" in the same three places | "Request a consultation" — header, hero, form |
| 10 | Verified at 390px and 1440px, screenshots in the handover | Same | Same | Same |

The screenshots from the final pass are in `docs/screenshots/`.
