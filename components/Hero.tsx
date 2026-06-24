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
          poster="/images/about-cargo.jpg"
          aria-hidden="true"
          className="h-full w-full object-cover"
        >
          <source src="/videos/hero-cargo.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950/95 via-navy-900/85 to-navy-800/70" />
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
              Dar es Salaam to regions across Tanzania
            </div>

            <h1 className="mt-6 text-balance font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Reliable Cargo,{" "}
              <span className="bg-gradient-to-r from-brand-400 via-brand-500 to-brand-300 bg-clip-text text-transparent">
                Car Hire
              </span>{" "}
              &amp; Travel
            </h1>

            <p className="mt-6 max-w-2xl text-pretty text-base text-white/80 sm:text-lg md:text-xl">
              From parcels and car hire to bus tickets across Tanzania.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="#contact" className="btn-primary">
                Send a Parcel
                <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M4 10h12m0 0l-4-4m4 4l-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <Link href="#services" className="btn-ghost-white">
                Explore Services
              </Link>
            </div>

            <dl className="mt-12 grid max-w-2xl grid-cols-2 gap-6 sm:grid-cols-4">
              {[
                { v: "TZ-wide", l: "Coverage" },
                { v: "Daily", l: "Departures" },
                { v: "Pro", l: "Drivers" },
                { v: "24/7", l: "Support" },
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

              <div className="glass-dark space-y-5 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/50">Popular route</p>
                    <p className="text-sm font-semibold text-white">Dar es Salaam → Dodoma</p>
                  </div>
                  <span className="rounded-full bg-brand-500/15 px-3 py-1 text-xs font-semibold text-brand-300">
                    Regular departures
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {[
                    {
                      l: "Cargo",
                      icon: "M3 16h13V7H3v9zm13-6h3l2 3v4h-5M5 19a2 2 0 100-4 2 2 0 000 4zm11 0a2 2 0 100-4 2 2 0 000 4z",
                    },
                    {
                      l: "Car Hire",
                      icon: "M5 17h11V9H5v8zm11-6h2l2 3v3h-4M7 19a2 2 0 100-4 2 2 0 000 4zm9 0a2 2 0 100-4 2 2 0 000 4z",
                    },
                    {
                      l: "Bus Ticket",
                      icon: "M4 18h16V6H4v12zm3-9h10M7 15h2m8 0h2",
                    },
                  ].map((m) => (
                    <div key={m.l} className="flex flex-col items-center gap-2 rounded-xl bg-white/5 px-3 py-4 text-center text-white">
                      <svg className="h-5 w-5 text-brand-400" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d={m.icon} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className="text-xs font-semibold tracking-wide">{m.l}</span>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-wider text-white/50">How can we help?</p>
                  <p className="mt-1 text-sm text-white/90">
                    Send cargo, hire a vehicle or book an intercity bus ticket — all through one team.
                  </p>
                </div>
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
