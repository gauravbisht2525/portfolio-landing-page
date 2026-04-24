export default function Home() {
  return (
    <main className="relative min-h-screen bg-ink text-bone">

      {/* Gallery frame — decorative inset border */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-4 z-50 border border-hairline"
      />

      <div className="flex min-h-screen flex-col px-8 py-6 sm:px-10 sm:py-7">

        {/* ── Top chrome ── */}
        <header
          aria-hidden="true"
          className="flex items-center justify-between animate-fade-in"
          style={{ animationDelay: "1200ms" }}
        >
          <span className="font-mono text-[10px] tracking-widest text-muted">
            GD ——
          </span>
          <span className="font-mono text-[10px] tracking-widest text-muted">
            Available — Summer 2026
          </span>
        </header>

        {/* ── Main canvas: hero anchored to bottom-left ── */}
        <div className="flex flex-1 flex-col justify-end pb-8">

          {/* ── Hero composition ── */}
          <section aria-label="Hero">

            {/* Eyebrow */}
            <p
              className="mb-6 font-mono text-[10px] uppercase tracking-[0.25em] text-muted animate-fade-in"
              style={{ animationDelay: "100ms" }}
            >
              Portfolio — 2026
            </p>

            {/* Display name — two-line composition */}
            <h1 className="mb-8 font-serif font-normal leading-[1.0] tracking-[-0.03em]">
              {/* Line 1: "Gaurav" */}
              <span className="block overflow-hidden">
                <span
                  className="block animate-reveal-up"
                  style={{
                    fontSize: "clamp(4rem, 10vw, 11rem)",
                    animationDelay: "250ms",
                  }}
                >
                  Gaurav
                </span>
              </span>
              {/* Line 2: "Designs" — italic, slightly indented */}
              <span className="block overflow-hidden pl-3 sm:pl-6">
                <span
                  className="block italic animate-reveal-up"
                  style={{
                    fontSize: "clamp(4rem, 10vw, 11rem)",
                    animationDelay: "450ms",
                  }}
                >
                  Designs
                </span>
              </span>
            </h1>

            {/* Tagline */}
            <p
              className="mb-10 max-w-sm font-serif text-base leading-relaxed text-muted text-balance animate-fade-in"
              style={{ animationDelay: "750ms" }}
            >
              Crafting websites that convert — through the rigour of design
              and the weight of considered type.
            </p>

            {/* CTA — text link with draw-in underline */}
            <a
              href="#contact"
              className="group relative inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors duration-300 hover:text-bone focus-visible:text-bone focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ink animate-fade-in"
              style={{ animationDelay: "950ms" }}
            >
              <span className="relative">
                Get in touch
                {/* Underline draws in from left on hover */}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 left-0 h-px w-0 bg-current transition-[width] duration-500 ease-out group-hover:w-full group-focus-visible:w-full"
                />
              </span>
              <span aria-hidden="true">→</span>
            </a>

          </section>
        </div>

        {/* ── Bottom chrome ── */}
        <footer
          className="flex items-center justify-between animate-fade-in"
          style={{ animationDelay: "1400ms" }}
        >
          <span className="font-mono text-[10px] tracking-widest text-muted">
            Based in Mumbai, IST
          </span>
          <span className="font-mono text-[10px] tracking-widest text-muted">
            01 / Hero
          </span>
        </footer>

      </div>
    </main>
  );
}
