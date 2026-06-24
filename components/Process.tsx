const steps = [
  {
    n: "01",
    t: "Tell us what you are sending",
    d: "Share the item, destination, size and preferred timing — we will recommend the right service.",
  },
  {
    n: "02",
    t: "Receive the price & instructions",
    d: "Get a clear quotation, drop-off point or pickup arrangement and delivery timeline.",
  },
  {
    n: "03",
    t: "Drop off or request pickup",
    d: "Bring your cargo to our branch or ask for collection where door-to-door is available.",
  },
  {
    n: "04",
    t: "Recipient collects or receives delivery",
    d: "The receiver is notified and can collect at the destination or receive direct delivery.",
  },
];

export default function Process() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy-50 via-white to-brand-50/40 py-24 sm:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">How cargo delivery works</span>
          <h2 className="mt-4 font-display text-3xl font-bold text-navy-900 sm:text-4xl md:text-5xl">
            Four steps. Zero guesswork.
          </h2>
          <p className="mt-5 text-pretty text-base text-navy-600 sm:text-lg">
            A simple, transparent process so your parcel or cargo reaches its
            destination without confusion.
          </p>
        </div>

        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li
              key={s.n}
              className="group relative rounded-2xl border border-navy-100 bg-white/80 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex items-start justify-between">
                <span className="font-display text-4xl font-bold text-brand-500/30 transition-colors group-hover:text-brand-500">
                  {s.n}
                </span>
                {i < steps.length - 1 && (
                  <svg className="hidden h-6 w-6 text-navy-200 lg:block" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M5 12h14m0 0l-5-5m5 5l-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold text-navy-900">
                {s.t}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-600">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
