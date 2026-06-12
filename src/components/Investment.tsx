import { Reveal } from "./Reveal";
import { MaskHeading } from "./MaskHeading";

// Per client instruction (Jun 2026): the public revenue scenarios, land-value
// benchmark numbers, and operator term-sheet payouts (former "pages 15 & 16")
// are removed from the public page and placed behind an NDA "Data Room" request.
const DOCUMENTATION = [
  "Financial simulations — 15–25 year horizon",
  "Operator term sheets — premium & mid-premium",
  "Independent property valuation",
  "Site plans & built-up area schedule",
  "Title opinion & licence register",
];

export function Investment() {
  return (
    <section id="investment" className="tone-ivory relative">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10 py-28 lg:py-40">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20">
          {/* Left — narrative (no public projections) */}
          <div>
            <Reveal>
              <span className="eyebrow">Investment Opportunity</span>
            </Reveal>
            <h2 className="h-display text-[clamp(2.2rem,4.5vw,3.6rem)] mt-8">
              <MaskHeading as="span" className="block">
                A Generational
              </MaskHeading>
              <MaskHeading as="span" delay={1} className="block">
                <em>Waterfront Asset</em>
              </MaskHeading>
            </h2>
            <Reveal delay={200}>
              <span className="rule-gold mt-8" />
            </Reveal>
            <Reveal delay={260}>
              <div className="mt-10 space-y-5 body-text">
                <p>
                  Waterfront land on the Vembanad backwater system is a
                  constrained and increasingly valued category, with recent
                  institutional transactions establishing a clear market rate for
                  the segment.
                </p>
                <p>
                  This property — 14.41 acres, 900 feet of water frontage, fully
                  built, licensed, and previously operated to near-full occupancy
                  — represents a compelling entry into one of India&rsquo;s most
                  consistently performing hospitality markets, with meaningful
                  upside from expansion and operator partnership.
                </p>
                <p>
                  Detailed revenue models, comparable land valuations, and the
                  operator term sheets on record are shared with qualified parties
                  following a brief, confidential introduction.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right — Available Documentation (NDA-gated; replaces public financials) */}
          <div>
            <Reveal delay={120}>
              <div
                className="p-7 lg:p-9 h-full flex flex-col justify-center"
                style={{ background: "var(--ink)", color: "var(--ivory)" }}
              >
                <p className="text-[0.72rem] tracking-[0.22em] uppercase text-brass-light mb-7">
                  Available Documentation
                </p>
                <ul className="divide-y" style={{ borderColor: "rgba(242,235,222,0.12)" }}>
                  {DOCUMENTATION.map((d) => (
                    <li
                      key={d}
                      className="py-4 text-cream/85 text-[0.95rem] leading-snug border-t border-[rgba(242,235,222,0.12)] first:border-t-0"
                    >
                      {d}
                    </li>
                  ))}
                </ul>
                <p className="mt-7 text-[0.82rem] leading-relaxed text-cream/55">
                  Released to qualified parties — institutional investors, family
                  offices, and hospitality operators — following execution of a
                  non-disclosure agreement.
                </p>
                <a href="#contact" className="cta-fill mt-8 self-start">
                  Request the Data Room
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
