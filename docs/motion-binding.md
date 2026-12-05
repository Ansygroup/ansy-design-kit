# Motion binding

The kit's motion layer is `assets/js/spring.js`. It implements the primitive
contract from the AI Design Vault (`obsidian/frontend/motion-system.md`) by name,
so a page written here reads the same as one written in a framework project.

| Primitive | Trigger | Used for |
|---|---|---|
| `SpringKit.Inview(el, opts)` | element enters the viewport | reveals, fade/slide-in |
| `SpringKit.SpringTrigger(el, opts)` | scroll progress across a range | parallax, scrub, snap |
| `SpringKit.Hover(el, opts)` | pointer enter/leave, off on touch | hover motion |
| `SpringKit.Handle(el, opts)` | a content swap | smooth enter/exit |
| `SpringKit.Pointer(scope, el, opts)` | pointer position | pointer-driven spring (extension) |

Shared props follow the contract: `from` / `to` (numbers or unit-free values),
`config` (`tension` / `friction`), `mode` (`once` / `always`, or `scrub` /
`toggle`), `delayIn` / `delayOut`, `disableOnMobile`.

## Deviation: no animation library

The vault's default for plain HTML is the `motion` library. We do not use it.

- **Why.** A single-file page here carries a 300KB / 1.5s mobile budget. The
  binding is 9.8KB unminified and about 4KB minified; `motion` is roughly 40KB
  before tree-shaking. Three of our pages animate a hero, a ring and a reveal.
- **What the vault allows.** Its own rule is that a binding already installed
  wins, and that adding a library needs the user's agreement first. No library
  was installed, and the owner asked for the vanilla path.
- **What we keep.** Spring physics (mass-tension-friction integration), retarget
  mid-flight, one shared `requestAnimationFrame` ticker with
  subscribe/unsubscribe, transform and opacity only, reduced motion jumps to the
  end state, and hover disabled on touch.

## Rules the binding enforces

- One ticker for the page: `subscribe(fn)` returns an unsubscribe, and the loop
  stops when the last subscriber leaves.
- Content exists before motion: the binding only animates elements that are
  already in the DOM and visible without JavaScript.
- Reduced motion: `Inview`, `SpringTrigger` and `Pointer` set the end state and
  return without subscribing. `Handle` swaps instantly.
- Mobile: `Pointer` is off below 47.99rem regardless of pointer type, so a narrow
  window gets the static version, not just a touch device.

## Verified

`python3 scripts/verify.py` covers the mechanical rules. Runtime checks that a
script cannot make (tap targets, type ratio, motion itself) are measured in a
browser at 390 and 1440 and recorded in the task report.

## Known by design — do not "fix" these

Two things in the templates look like edge bugs in a screenshot and are not. Checked on 5 December 2026 across all four templates at 390 and 1440.

- **The marquee strip runs past both edges.** The track is a continuous band inside `.marquee`, which clips it (`overflow: hidden`). At 390 the track is 973px wide in a 390px frame, at 1440 it is 1089px in a 1440px frame. It is meant to bleed: the strip has no start or end, and the shared ticker moves it. Removing the bleed would put a visible gap at the ends.
- **The law-firm hero photo bleeds past the sides.** `.hero__bg` is scaled 1.08 and the scroll drift moves it, so it extends 16px past each edge at 390 and 28px at 1440. The hero clips it, so nothing shows outside the section. The bleed is the room the drift needs; without it the photo edge would slide into frame.

Everything else on those pages stays inside the viewport: horizontal overflow (scrollWidth minus clientWidth) is 0 on all four templates at both widths, and no fixed or floating control sits near a corner.
