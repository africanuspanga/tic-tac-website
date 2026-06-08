const items = [
  {
    quote:
      "We've imported from China for years — switching to TIC TAC cut our clearance time at Dar es Salaam Port by half.",
    name: "Operations Manager",
    role: "FMCG importer, Tanzania",
  },
  {
    quote:
      "Reliable cross-border trucking into the Copperbelt. Our copper cathodes arrive on schedule, every shipment.",
    name: "Logistics Director",
    role: "Mining group, Zambia",
  },
  {
    quote:
      "Honest pricing, sharp documentation and a team that actually answers the phone at 2am. That's rare in this industry.",
    name: "Founder",
    role: "Construction firm, Malawi",
  },
];

export default function Testimonials() {
  return (
    <section className="relative bg-white py-24 sm:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">Client voices</span>
          <h2 className="mt-4 font-display text-3xl font-bold text-navy-900 sm:text-4xl md:text-5xl">
            Trusted by importers, miners and traders across the region.
          </h2>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {items.map((it, i) => (
            <figure
              key={i}
              className="relative flex flex-col rounded-2xl border border-navy-100 bg-navy-50/40 p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <svg className="h-8 w-8 text-brand-500" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M7 7h4v4H7c0 3 1 5 4 6v2c-5-1-7-4-7-9V7zm9 0h4v4h-4c0 3 1 5 4 6v2c-5-1-7-4-7-9V7z" />
              </svg>
              <blockquote className="mt-4 flex-1 text-pretty text-base leading-relaxed text-navy-800">
                &ldquo;{it.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 border-t border-navy-100 pt-4">
                <p className="font-display font-semibold text-navy-900">{it.name}</p>
                <p className="text-sm text-navy-500">{it.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
