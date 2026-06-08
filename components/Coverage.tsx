const countries = [
  {
    name: "Tanzania",
    code: "TZ",
    role: "HQ & operations base",
    hubs: ["Dar es Salaam", "Mwanza", "Mbeya", "Kigoma"],
  },
  {
    name: "DR Congo",
    code: "CD",
    role: "Mining & inland delivery",
    hubs: ["Lubumbashi", "Kolwezi"],
  },
  {
    name: "Zambia",
    code: "ZM",
    role: "Copperbelt logistics",
    hubs: ["Lusaka", "Ndola", "Kitwe"],
  },
  {
    name: "Malawi",
    code: "MW",
    role: "Cross-border freight",
    hubs: ["Lilongwe", "Blantyre"],
  },
  {
    name: "China",
    code: "CN",
    role: "Origin sourcing & consolidation",
    hubs: ["Shanghai", "Shenzhen", "Guangzhou", "Yiwu"],
  },
  {
    name: "Plus the world",
    code: "🌍",
    role: "Global trade lanes",
    hubs: ["UAE", "Europe", "Türkiye", "India", "USA"],
  },
];

export default function Coverage() {
  return (
    <section
      id="coverage"
      className="relative overflow-hidden bg-navy-950 py-24 text-white sm:py-32"
    >
      <div className="absolute inset-0 -z-10 bg-grid-pattern bg-[size:48px_48px] opacity-20" />
      <div className="absolute -left-32 top-20 -z-10 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="absolute -right-32 bottom-10 -z-10 h-80 w-80 rounded-full bg-navy-700/40 blur-3xl" />

      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
            Coverage
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl md:text-5xl">
            Rooted in Tanzania.{" "}
            <span className="bg-gradient-to-r from-brand-300 to-brand-500 bg-clip-text text-transparent">
              Reaching every market that matters.
            </span>
          </h2>
          <p className="mt-5 text-pretty text-base text-white/70 sm:text-lg">
            From the Port of Dar es Salaam we serve neighbouring Africa and
            connect our customers to the world&apos;s largest manufacturing and
            consumer markets.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {countries.map((c) => (
            <div
              key={c.name}
              className="glass-dark group relative overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-400/40"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-display text-xl font-semibold text-white">
                    {c.name}
                  </p>
                  <p className="mt-1 text-sm text-white/60">{c.role}</p>
                </div>
                <span className="rounded-lg bg-brand-500/15 px-3 py-1 font-display text-sm font-bold text-brand-300">
                  {c.code}
                </span>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {c.hubs.map((h) => (
                  <span
                    key={h}
                    className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/80"
                  >
                    {h}
                  </span>
                ))}
              </div>

              <div className="absolute -bottom-12 -right-12 h-32 w-32 rounded-full bg-brand-500/0 transition-colors duration-500 group-hover:bg-brand-500/10" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
