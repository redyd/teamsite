export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      {/* Dark Editorial Hero */}
      <section className="surface-grain relative flex min-h-[82vh] flex-col justify-between overflow-hidden bg-obsidian text-ivory">
        {/* Atmospheric dark-gold horizon & vignette — subtle, photographic feel */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,13,11,0.55) 0%, rgba(10,13,11,0.18) 28%, rgba(10,13,11,0.92) 68%, #0a0d0b 100%), radial-gradient(120% 42% at 38% 22%, rgba(138,104,48,0.42) 0%, rgba(62,48,22,0.22) 45%, rgba(10,13,11,0) 78%)",
          }}
        />

        <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-7 md:px-10">
          <a
            href="#"
            className="inline-flex items-center gap-2 font-serif text-2xl tracking-[-0.01em] text-ivory"
          >
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              className="text-ivory"
            >
              <path
                d="M2 14V4L7 11L11 4V14M14 4V14"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="square"
              />
            </svg>
            Meridian
          </a>

          <nav className="hidden items-center gap-8 text-[13px] text-ivory-muted md:flex">
            <a href="#about" className="transition-colors hover:text-ivory">
              About
            </a>
            <a href="#practices" className="transition-colors hover:text-ivory">
              Services
            </a>
            <a href="#impact" className="transition-colors hover:text-ivory">
              Impact
            </a>
            <a href="#contact" className="transition-colors hover:text-ivory">
              Contact
            </a>
          </nav>

          <a href="#contact" className="btn-primary">
            Book a consultation
          </a>
        </header>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 pt-28 md:px-10 md:pb-24">
          <p className="eyebrow text-ivory/75">Strategy &amp; Transformation</p>

          <div className="mt-5 grid gap-8 md:grid-cols-12 md:items-end">
            <h1 className="display-hero text-ivory md:col-span-7">
              Strategy that{" "}
              <em className="italic text-accent-bright">moves</em> with you
            </h1>

            <div className="flex flex-col gap-6 md:col-span-5 md:pl-6">
              <p className="max-w-sm text-[14px] leading-[1.6] text-ivory-muted">
                We help enterprise leaders navigate change with the same
                precision a line of longitude gives a ship at sea — a fixed
                reference through moving terrain.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a href="#contact" className="btn-primary">
                  Book a consultation
                </a>
                <a href="#practices" className="btn-secondary-dark">
                  See our work
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Partner Strip */}
      <section className="border-b border-border/80 bg-background">
        <div className="mx-auto max-w-6xl px-6 py-12 md:px-10">
          <p className="text-center text-xs text-muted">
            Trusted by industry leaders
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-12 gap-y-4 text-sm font-medium tracking-tight text-foreground/45 md:gap-x-16">
            <span>HSBC</span>
            <span>Microsoft</span>
            <span>airbnb</span>
            <span>Google</span>
            <span>Spotify</span>
            <span className="tracking-[0.16em]">SIEMENS</span>
          </div>
        </div>
      </section>

      {/* Editorial Intro — Asymmetric 12-column */}
      <section id="about" className="mx-auto w-full max-w-6xl px-6 py-24 md:px-10 md:py-32">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="eyebrow text-accent-text">Who we are</p>
          </div>

          <div className="md:col-span-9">
            <p className="lead-editorial text-foreground">
              Meridian is an independent strategy practice working with
              executive teams across 18 countries. We&apos;re small enough to
              stay close to the work and senior enough to be trusted with the
              decisions that matter most.
            </p>
            <p className="mt-6 max-w-2xl text-[17px] leading-[1.55] text-foreground/80">
              No frameworks for their own sake. No decks that outlive the
              problem they were built for. Just a fixed point of reference while
              everything else is moving.
            </p>

            <div className="mt-14 grid gap-4 sm:grid-cols-3">
              <article className="card-surface p-6">
                <div className="icon-badge mb-7">
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
                  </svg>
                </div>
                <h3 className="font-serif text-[22px] leading-tight text-foreground">
                  Global Expertise
                </h3>
                <p className="mt-2.5 text-[13px] leading-[1.6] text-muted">
                  Teams embedded across 18 countries, grounded in local market
                  realities.
                </p>
              </article>

              <article className="card-surface p-6">
                <div className="icon-badge mb-7">
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
                    <path d="M22 12A10 10 0 0 0 12 2v10z" />
                  </svg>
                </div>
                <h3 className="font-serif text-[22px] leading-tight text-foreground">
                  Data-Driven
                </h3>
                <p className="mt-2.5 text-[13px] leading-[1.6] text-muted">
                  Every recommendation traced back to operational reality and
                  measured outcomes.
                </p>
              </article>

              <article className="card-surface p-6">
                <div className="icon-badge mb-7">
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M5 20a7 7 0 0 1 14 0" />
                  </svg>
                </div>
                <h3 className="font-serif text-[22px] leading-tight text-foreground">
                  Human-Centered
                </h3>
                <p className="mt-2.5 text-[13px] leading-[1.6] text-muted">
                  Strategy that accounts for the people who have to execute it
                  every day.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Practices Grid */}
      <section id="practices" className="mx-auto w-full max-w-6xl px-6 pb-28 md:px-10">
        <div className="mx-auto max-w-xl text-center">
          <p className="eyebrow text-accent-text">What we do</p>
          <h2 className="display-section mt-3 text-foreground">
            Six practices, one point of view
          </h2>
          <p className="mt-4 text-[14px] leading-[1.6] text-muted">
            Each engagement is staffed lean and led by a partner from day one —
            never handed off to a team you haven&apos;t met.
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {/* Featured Forest Card */}
          <article className="card-forest surface-grain flex min-h-[22rem] flex-col justify-between p-7">
            <div className="flex flex-1 items-center justify-center py-6">
              <svg
                aria-hidden="true"
                width="104"
                height="104"
                viewBox="0 0 104 104"
                fill="none"
                className="text-ivory/85"
              >
                <circle
                  cx="52"
                  cy="52"
                  r="42"
                  stroke="currentColor"
                  strokeWidth="1.1"
                />
                <path
                  d="M52 10V22M52 82V94M10 52H22M82 52H94M52 40V64M40 52H64"
                  stroke="currentColor"
                  strokeWidth="1.1"
                />
              </svg>
            </div>
            <div>
              <h3 className="display-card text-ivory">Strategy Consulting</h3>
              <p className="mt-2 text-[13px] leading-[1.55] text-ivory/78">
                Corporate and growth strategy for leadership teams facing an
                inflection point.
              </p>
            </div>
          </article>

          {/* Neutral Stone Card 1 */}
          <article className="card-surface flex min-h-[22rem] flex-col justify-between p-7">
            <div className="flex flex-1 items-center justify-center py-6">
              <svg
                aria-hidden="true"
                width="104"
                height="104"
                viewBox="0 0 104 104"
                fill="none"
                className="text-foreground/80"
              >
                <ellipse
                  cx="52"
                  cy="24"
                  rx="28"
                  ry="10"
                  stroke="currentColor"
                  strokeWidth="1.1"
                />
                <path
                  d="M24 24v52c0 5.5 12.5 10 28 10s28-4.5 28-10V24"
                  stroke="currentColor"
                  strokeWidth="1.1"
                />
                <path
                  d="M24 41c0 5.5 12.5 10 28 10s28-4.5 28-10M24 58c0 5.5 12.5 10 28 10s28-4.5 28-10"
                  stroke="currentColor"
                  strokeWidth="1.1"
                />
              </svg>
            </div>
            <div>
              <h3 className="display-card text-foreground">
                Digital Transformation
              </h3>
              <p className="mt-2 text-[13px] leading-[1.55] text-muted">
                Modernizing operations, platforms, and decision-making around
                real data.
              </p>
            </div>
          </article>

          {/* Neutral Stone Card 2 */}
          <article className="card-surface flex min-h-[22rem] flex-col justify-between p-7">
            <div className="flex flex-1 items-center justify-center py-6">
              <svg
                aria-hidden="true"
                width="104"
                height="104"
                viewBox="0 0 104 104"
                fill="none"
                className="text-foreground/80"
              >
                <path
                  d="M52 14L82 25v26c0 21-13 33-30 39C35 84 22 72 22 51V25l30-11z"
                  stroke="currentColor"
                  strokeWidth="1.1"
                />
                <path
                  d="M40 52l8 8 16-16"
                  stroke="currentColor"
                  strokeWidth="1.1"
                />
              </svg>
            </div>
            <div>
              <h3 className="display-card text-foreground">Risk Advisory</h3>
              <p className="mt-2 text-[13px] leading-[1.55] text-muted">
                Governance, resilience, and regulatory strategy for regulated
                industries.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* Dark Impact Metrics Band with Subtle Contour Lines */}
      <section
        id="impact"
        className="surface-grain relative overflow-hidden bg-obsidian text-ivory"
      >
        {/* Subtle organic topographic contours */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 420"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]"
        >
          <path
            d="M-50 320C180 260 340 390 600 310C860 230 1020 350 1260 270"
            stroke="#3fbc62"
            strokeWidth="1.2"
          />
          <path
            d="M-50 260C200 190 380 330 640 240C900 150 1040 280 1260 200"
            stroke="#3fbc62"
            strokeWidth="1.2"
          />
          <path
            d="M-50 200C220 120 420 270 680 175C940 80 1080 210 1260 130"
            stroke="#3fbc62"
            strokeWidth="1.2"
          />
        </svg>

        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-28">
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="eyebrow text-accent-bright">Impact metrics</p>
              <h2 className="display-section mt-3 text-ivory">
                Transformation measured in movement
              </h2>
            </div>
            <p className="text-[14px] leading-[1.6] text-ivory-muted md:col-span-5 md:pl-8">
              Our work is evaluated on durable operational change — never on
              short-term optics.
            </p>
          </div>

          <div
            id="contact"
            className="mt-16 grid gap-10 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-obsidian-border"
          >
            {[
              {
                value: "40%",
                label: "Average efficiency gain across operations programs",
              },
              {
                value: "120+",
                label: "Enterprise clients advised across critical transitions",
              },
              {
                value: "18",
                label: "Countries where partner-led teams operate on the ground",
              },
            ].map((metric, idx) => (
              <div
                key={metric.label}
                className={idx === 0 ? "sm:pr-10" : "sm:px-10"}
              >
                <p className="metric-value text-accent-bright">{metric.value}</p>
                <p className="mt-3 max-w-[16rem] text-[13px] leading-[1.6] text-ivory-muted">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
