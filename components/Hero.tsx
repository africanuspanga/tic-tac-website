import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-navy-950 text-white"
    >
      <div className="absolute inset-0 -z-10">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/about.png"
          aria-hidden="true"
          className="h-full w-full object-cover"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950/95 via-navy-900/80 to-navy-800/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(242,101,34,0.25),transparent_55%)]" />
        <div className="absolute inset-0 bg-grid-pattern bg-[size:64px_64px] opacity-30" />
      </div>

      <div className="container-x relative flex min-h-[100svh] flex-col justify-center pb-20 pt-36 sm:pt-40">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 animate-fade-up">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
              <span className="relative inline-flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
              </span>
              10+ Years Moving Trade Across East &amp; Central Africa
            </div>

            <h1 className="mt-6 text-balance font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              From Dar es Salaam{" "}
              <span className="bg-gradient-to-r from-brand-400 via-brand-500 to-brand-300 bg-clip-text text-transparent">
                to anywhere
              </span>{" "}
              your cargo needs to go.
            </h1>

            <p className="mt-6 max-w-2xl text-pretty text-base text-white/80 sm:text-lg md:text-xl">
              TIC TAC Logistic is your trusted freight forwarding, clearing
              &amp; forwarding partner — connecting Tanzania, DR Congo, Zambia,
              Malawi and global trade lanes from China and beyond, by sea, air
              and road.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="#contact" className="btn-primary">
                Request a Free Quote
                <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M4 10h12m0 0l-4-4m4 4l-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <Link href="#services" className="btn-ghost-white">
                Explore Our Services
              </Link>
            </div>

            <dl className="mt-12 grid max-w-2xl grid-cols-2 gap-6 sm:grid-cols-4">
              {[
                { v: "10+", l: "Years experience" },
                { v: "5+", l: "Countries served" },
                { v: "5K+", l: "Shipments cleared" },
                { v: "24/7", l: "Operations support" },
              ].map((s) => (
                <div key={s.l} className="border-l border-white/15 pl-4">
                  <dt className="font-display text-2xl font-bold text-white sm:text-3xl">
                    {s.v}
                  </dt>
                  <dd className="mt-1 text-xs uppercase tracking-wider text-white/60">
                    {s.l}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="relative animate-fade-in">
              <div className="absolute -inset-6 -z-10 rounded-3xl bg-gradient-to-br from-brand-500/30 via-transparent to-navy-700/30 blur-2xl" />

              <div className="glass-dark space-y-4 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/20 text-brand-400">
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M3 7l9-4 9 4-9 4-9-4zm0 5l9 4 9-4M3 17l9 4 9-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-white/50">Live Shipment</p>
                      <p className="text-sm font-semibold text-white">TIC-2086 · Container</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                    In transit
                  </span>
                </div>

                <div className="space-y-3">
                  {[
                    { p: "Shanghai, China", s: "Departed · 14 May", done: true },
                    { p: "Indian Ocean", s: "In transit · ETA 7 days", done: true, active: true },
                    { p: "Dar es Salaam Port", s: "Clearance scheduled", done: false },
                    { p: "Lubumbashi, DRC", s: "Final delivery", done: false },
                  ].map((step, i) => (
                    <div key={step.p} className="relative flex gap-4 pl-2">
                      {i < 3 && (
                        <span className="absolute left-[14px] top-7 h-full w-px bg-white/15" />
                      )}
                      <span
                        className={`relative z-10 mt-1 inline-flex h-6 w-6 flex-none items-center justify-center rounded-full border ${
                          step.active
                            ? "border-brand-400 bg-brand-500 text-white shadow-glow"
                            : step.done
                            ? "border-emerald-400/50 bg-emerald-400/20 text-emerald-300"
                            : "border-white/20 bg-white/5 text-white/40"
                        }`}
                      >
                        {step.done && !step.active ? (
                          <svg className="h-3 w-3" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                            <path d="M2 6.5l2.5 2.5L10 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        ) : (
                          <span className="h-1.5 w-1.5 rounded-full bg-current" />
                        )}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-white">{step.p}</p>
                        <p className="text-xs text-white/60">{step.s}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-dark mt-4 grid grid-cols-3 gap-3 p-4">
                {[
                  { l: "Sea", icon: "M2 18h20M4 14l2-2h12l2 2M7 14V8l5-2 5 2v6" },
                  { l: "Air", icon: "M3 16l18-6-7 12-2-7-9 1z" },
                  { l: "Road", icon: "M3 17h13V7H3v10zm13-7h3l2 3v4h-5m-9 3a2 2 0 100-4 2 2 0 000 4zm11 0a2 2 0 100-4 2 2 0 000 4z" },
                ].map((m) => (
                  <div key={m.l} className="flex flex-col items-center gap-1 rounded-xl bg-white/5 px-3 py-3 text-center text-white">
                    <svg className="h-5 w-5 text-brand-400" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d={m.icon} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="text-xs font-semibold tracking-wide">{m.l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/60 sm:flex">
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <span className="relative inline-flex h-9 w-5 rounded-full border border-white/30">
            <span className="absolute left-1/2 top-1.5 h-1.5 w-1.5 -translate-x-1/2 animate-bounce rounded-full bg-brand-400" />
          </span>
        </div>
      </div>
    </section>
  );
}
