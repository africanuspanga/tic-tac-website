const items = [
  {
    quote:
      "We send shop stock from Dar es Salaam to Dodoma every week, and the communication has always been clear.",
    name: "Retail Trader",
    role: "Kariakoo, Dar es Salaam",
    service: "Cargo transportation",
  },
  {
    quote:
      "The wedding cars arrived on time, clean and with professional drivers. It made our day much easier.",
    name: "Event Organizer",
    role: "Wedding client",
    service: "Car hire",
  },
  {
    quote:
      "I book bus tickets for my family through them every holiday. They explain the schedule and price upfront.",
    name: "Regular Traveller",
    role: "Intercity passenger",
    service: "Bus ticket booking",
  },
];

export default function Testimonials() {
  return (
    <section className="relative bg-navy-50/40 py-24 sm:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">Client voices</span>
          <h2 className="mt-4 font-display text-3xl font-bold text-navy-900 sm:text-4xl md:text-5xl">
            Trusted by traders, travellers and businesses.
          </h2>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {items.map((it, i) => (
            <figure
              key={i}
              className="relative flex flex-col rounded-2xl border border-navy-100 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <span className="w-fit rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                {it.service}
              </span>
              <svg className="mt-4 h-8 w-8 text-brand-500" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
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
