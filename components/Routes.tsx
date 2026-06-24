import Image from "next/image";

const routes = [
  "Dar es Salaam — Morogoro",
  "Dar es Salaam — Dodoma",
  "Dar es Salaam — Moshi",
  "Dar es Salaam — Boma Ng’ombe",
  "Dar es Salaam — Arusha",
  "Dar es Salaam — Mwanza",
  "Dar es Salaam — Mbeya",
  "Dar es Salaam — Iringa",
  "Dar es Salaam — Tanga",
  "Dar es Salaam — Singida",
];

export default function Routes() {
  return (
    <section
      id="routes"
      className="relative overflow-hidden bg-navy-950 py-24 text-white sm:py-32"
    >
      <div className="absolute inset-0 -z-20">
        <Image
          src="/images/routes-highway.jpg"
          alt="Truck driving on a rural Tanzanian highway"
          fill
          sizes="100vw"
          className="object-cover opacity-40"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-grid-pattern bg-[size:48px_48px] opacity-20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-950/80 via-navy-950/90 to-navy-950/95" />
      <div className="absolute -left-32 top-20 -z-10 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="absolute -right-32 bottom-10 -z-10 h-80 w-80 rounded-full bg-navy-700/40 blur-3xl" />

      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
            Routes &amp; Locations
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl md:text-5xl">
            From Dar es Salaam{" "}
            <span className="bg-gradient-to-r from-brand-300 to-brand-500 bg-clip-text text-transparent">
              to destinations across Tanzania
            </span>
          </h2>
          <p className="mt-5 text-pretty text-base text-white/70 sm:text-lg">
            We operate regular cargo, car-hire and bus-ticket routes from Dar es
            Salaam to major towns — and we can arrange transport beyond the
            listed destinations.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {routes.map((r) => (
            <div
              key={r}
              className="glass-dark group flex items-center justify-between gap-4 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-400/40"
            >
              <span className="font-display text-base font-semibold text-white">
                {r}
              </span>
              <svg className="h-5 w-5 flex-none text-brand-400 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14m0 0l-5-5m5 5l-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#contact"
            className="btn-primary inline-flex"
          >
            Check your destination
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M4 10h12m0 0l-4-4m4 4l-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
