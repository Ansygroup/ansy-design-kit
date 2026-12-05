import { Reveal, MaskReveal, Magnetic, Parallax, Reactive, Progress, useScrolled, usePointerLayer } from "./components/motion.jsx";

const img = (slug, w) => `/ansy-design-kit/assets/img/${slug}-${w}.webp`;
const set = (slug, widths) => widths.map((w) => `${img(slug, w)} ${w}w`).join(", ");

const IMG = {
  hero: { src: img("dental-hero", 1200), set: set("dental-hero", [480, 800, 1200]) },
  plan: { src: img("dental-plan", 1200), set: set("dental-plan", [480, 800, 1200]) },
  patient: { src: img("dental-detail", 800), set: set("dental-detail", [480, 800]) },
};

const treatments = [
  { price: "£65 · 30 minutes", title: "Check-ups & hygiene", body: "An exam, a clean, and a written plan. No treatment is booked on the day unless you ask for it." },
  { price: "from £2,400 · 9 months", title: "Invisalign", body: "Scanned and planned in-house, with a 3D preview of the result before you commit to anything." },
  { price: "£95 · same day", title: "Emergency care", body: "Pain, chips, lost fillings. Two slots are held back every weekday morning for people in pain." },
];

const steps = [
  { n: "01", title: "Book in a minute", body: "Call, or use the form at the bottom of this page. We confirm the same working day, by phone or text." },
  { n: "02", title: "We quote before we start", body: "You leave the exam with a printed plan: what needs doing, in what order, and what each item costs. Nothing gets added later without your yes." },
  { n: "03", title: "Out in one visit where we can", body: "Most fillings and single crowns are finished in one appointment. If it needs two, we book both before you leave." },
];

const team = [
  { name: "Dr Amara Osei", detail: "Principal dentist · GDC 128745 · King's College London, fifteen years in general practice", tag: "General & cosmetic" },
  { name: "Dr Tomas Keller", detail: "Implants & restorative · GDC 154209 · Zurich, then a residency in Manchester", tag: "Implants & crowns" },
  { name: "Hannah Baird", detail: "Hygienist · GDC 196330 · The person who will actually teach you to floss", tag: "Hygiene" },
];

const prices = [
  ["New patient exam, with X-rays", "£65"],
  ["Hygiene visit", "£55"],
  ["White filling", "from £95"],
  ["Crown", "£480"],
  ["Invisalign, full case", "from £2,400"],
  ["Emergency appointment", "£95"],
];

const faqs = [
  { q: "Do you take NHS patients?", a: "We are a private practice. We keep a small number of NHS places for under-18s — call and we will tell you honestly whether one is free." },
  { q: "I am nervous. Really nervous.", a: "Say so when you book. You get a longer appointment, numbing gel before any needle, and the right to stop at any point with a raised hand." },
  { q: "Can I pay monthly?", a: "Yes, on treatment over £500: 0% over 12 months through our practice plan, arranged at the desk in about ten minutes." },
];

function Arrow() {
  return (
    <svg className="h-[1em] w-[1em] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function App() {
  const scrolled = useScrolled();
  usePointerLayer();

  return (
    <>
      <Progress />
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-2 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Skip to content
      </a>

      <header
        className={`sticky top-0 z-40 border-b transition-colors duration-200 ${scrolled ? "border-line" : "border-transparent"}`}
        style={{ background: "color-mix(in oklab, var(--paper) 86%, transparent)", backdropFilter: "saturate(1.2) blur(12px)" }}
      >
        <div className="wrap flex items-center justify-between gap-6 py-3 md:py-4">
          <a href="#" className="whitespace-nowrap font-head text-[var(--step-0)] no-underline md:text-[var(--step-1)]">
            <svg className="me-2 inline-block h-[1.15em] w-[1.15em] flex-none align-[-0.12em]" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path fill="currentColor" fill-rule="evenodd" d="
    M44 216 V148
    A84 84 0 0 1 212 148
    V216 H184 V148
    A56 56 0 0 0 72 148
    V216 Z" /><path fill="currentColor" d="M104 18 H152 L143 48 H113 Z" /></svg>
            Northgate{" "}
            <span className="hidden font-body text-[var(--step--2)] uppercase tracking-[0.14em] text-ink3 sm:inline">
              Dental Studio
            </span>
          </a>
          <nav className="hidden gap-6 text-[var(--step--1)] lg:flex" aria-label="Primary">
            <a href="#treatments" className="text-ink2 no-underline hover:text-ink">Treatments</a>
            <a href="#visit" className="text-ink2 no-underline hover:text-ink">Your visit</a>
            <a href="#team" className="text-ink2 no-underline hover:text-ink">Team</a>
            <a href="#prices" className="text-ink2 no-underline hover:text-ink">Prices</a>
          </nav>
          <div className="flex items-center gap-3">
            <a className="link hidden md:inline-flex" href="tel:+441134560180">0113 456 0180</a>
            <Magnetic>
              <a className="btn px-4 py-2.5 text-[var(--step--2)] md:px-6 md:py-3.5 md:text-[var(--step--1)]" href="#book">
                Book <Arrow />
              </a>
            </Magnetic>
          </div>
        </div>
      </header>

      <main id="main">
        {/* hero */}
        <section data-spotlight className="pt-[clamp(2.5rem,5vw,4.5rem)] pb-[var(--section-y)]">
          <div className="wrap grid items-center gap-[clamp(2rem,4vw,4rem)] lg:grid-cols-[1.05fr_0.95fr]">
            <div className="flex flex-col gap-10">
              <p className="eyebrow">Northgate, Leeds · since 2011</p>
              <h1 className="text-[clamp(2.6rem,4.6vw,4.2rem)] font-normal">
                Dentistry that <em className="quote-face font-normal">doesn't</em> feel like a dentist.
              </h1>
              <p className="max-w-[46ch] text-[var(--step-1)] leading-[1.5] text-ink2">
                Two surgeries, a waiting room with actual daylight, and a team that tells you the full cost before anything starts.
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                <Magnetic>
                  <a className="btn" href="#book">Book an appointment <Arrow /></a>
                </Magnetic>
                <a className="link" href="#prices">See our prices</a>
              </div>
            </div>

            <Reactive className="relative">
              <Reveal variant="scale" className="figure aspect-[4/5] max-lg:aspect-[4/3]">
                <img
                  src={IMG.hero.src}
                  srcSet={IMG.hero.set}
                  sizes="(min-width: 60rem) 44vw, 92vw"
                  width="1200"
                  height="1500"
                  alt="A treatment room at Northgate Dental Studio with a chair beside a tall window"
                  fetchPriority="high"
                />
              </Reveal>
              <div className="absolute -bottom-6 start-4 grid gap-0.5 rounded-[var(--radius-tag)] border border-line bg-paper px-6 py-4 shadow-[var(--shadow-1)] md:-start-6 md:min-w-56">
                <span className="text-[var(--step--2)] text-ink3">Next available</span>
                <strong className="font-head text-[var(--step-1)] tracking-[-0.02em]">Thursday, 9:40am</strong>
                <span className="text-[var(--step--2)] text-ink3">Emergency slots held every weekday</span>
              </div>
            </Reactive>
          </div>
        </section>

        {/* promises */}
        <section aria-label="What to expect" className="border-y border-line">
          <div className="wrap grid md:grid-cols-3">
            {["Same-week emergency appointments", "One fixed price, quoted in writing", "0% finance over £500"].map((text, i) => (
              <Reveal
                key={text}
                i={i}
                className={`flex items-baseline gap-4 py-6 ${i > 0 ? "md:border-s md:border-line md:ps-6" : ""}`}
              >
                <span className="font-mono text-[var(--step--2)] text-accent">0{i + 1}</span>
                <span>{text}</span>
              </Reveal>
            ))}
          </div>
        </section>

        {/* treatments */}
        <section className="section" id="treatments">
          <div className="wrap flex flex-col gap-10">
            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div className="flex flex-col gap-4">
                <p className="eyebrow">Treatments</p>
                <h2 className="text-[var(--step-4)]">Everything a family needs, nothing it doesn't.</h2>
              </div>
              <p className="max-w-[var(--measure)] text-ink2">
                We do general dentistry, clear aligners and same-day emergency care. Anything specialist — implants, oral surgery, children's sedation — we refer to people we'd send our own families to.
              </p>
            </div>

            <div className="grid gap-10 md:grid-cols-3">
              {treatments.map((item, i) => (
                <Reveal key={item.title} i={i} className="border-t border-linestrong pt-6">
                  <div data-tilt className="flex flex-col gap-3">
                    <span className="font-mono text-[var(--step--1)] text-ink2">{item.price}</span>
                    <h3 className="text-[var(--step-2)]">{item.title}</h3>
                    <p className="text-ink2">{item.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* visit */}
        <section className="section-tight bg-paper2" id="visit">
          <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
            <div className="flex flex-col gap-6 self-start lg:sticky lg:top-28">
              <p className="eyebrow">Your visit</p>
              <h2 className="text-[var(--step-4)]">Three steps, no surprises.</h2>
              <p className="max-w-[var(--measure)] text-ink2">
                The part most people dread is not knowing. Here is exactly what happens, from the phone call to the invoice.
              </p>
            </div>
            <div>
              {steps.map((step, i) => (
                <Reveal key={step.n} i={i} className={`grid grid-cols-[auto_1fr] gap-6 py-10 ${i === 0 ? "" : "border-t border-line"}`}>
                  <span className="pt-1 font-mono text-[var(--step--1)] text-accent">{step.n}</span>
                  <div>
                    <h3 className="mb-2 text-[var(--step-2)]">{step.title}</h3>
                    <p className="text-ink2">{step.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* patient quote */}
        <section className="section">
          <div className="wrap">
            <Reveal variant="fade" className="grid overflow-hidden rounded-[var(--radius-tag)] bg-paper2 lg:grid-cols-2">
              <div className="min-h-full">
                <Parallax factor={0.06}>
                  <img
                    src={IMG.patient.src}
                    srcSet={IMG.patient.set}
                    sizes="(min-width: 64rem) 50vw, 100vw"
                    width="1000"
                    height="750"
                    loading="lazy"
                    alt="A patient smiling after a check-up"
                    className="h-full w-full object-cover object-[50%_18%] aspect-[4/3]"
                  />
                </Parallax>
              </div>
              <div className="flex flex-col gap-6 p-[clamp(1.75rem,4vw,3.5rem)]">
                <p className="eyebrow">Patients</p>
                <blockquote className="quote-face m-0 text-[var(--step-3)] leading-[1.15]">
                  “I hadn't seen a dentist in six years. Nobody made me feel bad about it, and nothing hurt.”
                </blockquote>
                <p className="text-[var(--step--1)] text-ink2">Priya, Roundhay · patient since 2023</p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* team */}
        <section className="section-tight" id="team">
          <div className="wrap flex flex-col gap-10">
            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div className="flex flex-col gap-4">
                <p className="eyebrow">The team</p>
                <h2 className="text-[var(--step-4)]">Two dentists. One hygienist. No rotating locums.</h2>
              </div>
              <p className="max-w-[var(--measure)] text-ink2">
                You see the same dentist each visit, and they keep the notes. It is a small practice on purpose.
              </p>
            </div>
            <div>
              {team.map((person, i) => (
                <Reveal key={person.name} i={i} className="grid gap-1 border-t border-line py-6 md:grid-cols-[1fr_auto] md:items-baseline">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-[var(--step-1)]">{person.name}</h3>
                    <p className="text-[var(--step--1)] text-ink2">{person.detail}</p>
                  </div>
                  <span className="font-mono text-[var(--step--1)]">{person.tag}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* prices */}
        <section className="section" id="prices">
          <div className="wrap grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
            <div className="flex flex-col gap-10">
              <div className="flex flex-col gap-4">
                <p className="eyebrow">Prices</p>
                <h2 className="text-[var(--step-4)]">The list on the wall, on the page.</h2>
                <p className="max-w-[var(--measure)] text-ink2">
                  Every price below is the whole price. If a treatment needs more than one visit, the total is agreed before the first one.
                </p>
              </div>
              <MaskReveal className="figure aspect-[3/2]">
                <img src={IMG.plan.src} srcSet={IMG.plan.set} sizes="(min-width: 60rem) 44vw, 92vw" width="1100" height="733" loading="lazy" alt="A dentist talking a patient through a treatment plan" />
              </MaskReveal>
            </div>
            <div>
              {prices.map(([label, value], i) => (
                <div key={label} className={`grid grid-cols-[1fr_auto] items-baseline gap-4 py-4 ${i === 0 ? "" : "border-t border-line"}`}>
                  <span>{label}</span>
                  <span className="font-mono tabular-nums">{value}</span>
                </div>
              ))}
              <p className="mt-6 text-[var(--step--1)] text-ink2">
                0% finance over 12 months on treatment over £500, through our practice plan.
              </p>
            </div>
          </div>
        </section>

        {/* faq */}
        <section className="section-tight">
          <div className="wrap grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
            <div className="flex flex-col gap-4">
              <p className="eyebrow">Questions</p>
              <h2 className="text-[var(--step-4)]">The three we get most.</h2>
            </div>
            <div>
              {faqs.map((item) => (
                <details key={item.q} className="group border-t border-line py-6 last:border-b">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-head text-[var(--step-1)]">
                    {item.q}
                    <span className="text-accent group-open:hidden">+</span>
                    <span className="hidden text-accent group-open:inline">−</span>
                  </summary>
                  <p className="mt-3 max-w-[var(--measure)] text-ink2">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* closing call to action */}
        <section className="section" id="book" style={{ background: "var(--accent-2)", color: "#f2fbf9" }}>
          <div className="wrap grid items-end gap-10 lg:grid-cols-[1.4fr_0.6fr]">
            <div className="flex flex-col gap-10">
              <p className="eyebrow" style={{ color: "rgba(242,251,249,0.72)" }}>Booking</p>
              <h2 className="text-[var(--step-5)]">The next free appointment is Thursday at 9:40.</h2>
              <p className="max-w-[46ch] text-[var(--step-1)] leading-[1.5]" style={{ color: "rgba(242,251,249,0.82)" }}>
                Call us, or send the form and we will ring you back the same working day.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <Magnetic>
                <a className="btn" href="tel:+441134560180" style={{ background: "#f2fbf9", color: "#0b2b26" }}>
                  Call 0113 456 0180
                  <svg className="h-[1em] w-[1em]" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                    <path d="M6.5 3h3l1.5 4.5-2 1.5a11 11 0 0 0 6 6l1.5-2 4.5 1.5v3A2.5 2.5 0 0 1 18.5 21C10.5 21 3 13.5 3 5.5A2.5 2.5 0 0 1 6.5 3Z" />
                  </svg>
                </a>
              </Magnetic>
              <a
                className="btn"
                href="mailto:hello@northgatedental.co.uk?subject=Appointment%20request"
                style={{ background: "transparent", color: "#f2fbf9", borderColor: "rgba(242,251,249,0.4)" }}
              >
                Email the practice
              </a>
              <p className="text-[var(--step--2)]" style={{ color: "rgba(242,251,249,0.66)" }}>
                Mon–Thu 8:00–18:30 · Fri 8:00–17:00 · Sat 9:00–13:00
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-16 text-[var(--step--1)] text-ink2">
        <div className="wrap grid gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <a href="#" className="font-head text-[var(--step-1)] text-ink no-underline">Northgate Dental Studio</a>
            <p className="mt-4">
              14 Northgate, Leeds LS1 5BT
              <br />
              0113 456 0180 · hello@northgatedental.co.uk
            </p>
          </div>
          <div>
            <h2 className="mb-3 font-body text-[var(--step--1)] font-medium uppercase tracking-[0.14em] text-ink3">Opening hours</h2>
            <p>Mon–Thu 8:00–18:30<br />Fri 8:00–17:00<br />Sat 9:00–13:00<br />Sun closed</p>
          </div>
          <div>
            <h2 className="mb-3 font-body text-[var(--step--1)] font-medium uppercase tracking-[0.14em] text-ink3">Practice</h2>
            <p>
              <a href="#treatments" className="no-underline hover:underline">Treatments</a><br />
              <a href="#prices" className="no-underline hover:underline">Prices</a><br />
              <a href="#team" className="no-underline hover:underline">Team</a><br />
              <a href="https://www.gdc-uk.org" rel="noopener" className="no-underline hover:underline">GDC register</a>
            </p>
          </div>
        </div>
        <div className="wrap mt-10">
          <hr className="rule" />
          <p className="mt-4 text-[var(--step--2)]">
            React + Tailwind build of the Ansy Design Kit dental template. Same tokens, same copy. Photography: Unsplash (see CREDITS.md).
          </p>
        </div>
      </footer>
    </>
  );
}
