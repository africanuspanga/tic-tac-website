const reasons = [
  {
    title: "Safe cargo handling",
    desc: "Your parcels and goods are handled carefully from drop-off to collection or final delivery.",
    icon: (
      <path d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4zM9 12l2 2 4-4" />
    ),
  },
  {
    title: "Reliable departure schedules",
    desc: "Regular departures on busy regional routes so your cargo and travellers keep moving.",
    icon: <path d="M12 8v4l3 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />,
  },
  {
    title: "Clear, honest pricing",
    desc: "No hidden fees. You receive a straightforward quote before anything moves.",
    icon: (
      <path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
    ),
  },
  {
    title: "Countrywide regional coverage",
    desc: "From Dar es Salaam to Morogoro, Dodoma, Arusha, Mwanza, Mbeya and beyond.",
    icon: (
      <path d="M12 2C7 2 4 6 4 10c0 6 8 12 8 12s8-6 8-12c0-4-3-8-8-8zm0 11a3 3 0 100-6 3 3 0 000 6z" />
    ),
  },
  {
    title: "Professional drivers",
    desc: "Experienced, courteous drivers for car hire, events, airport transfers and cargo runs.",
    icon: (
      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z" />
    ),
  },
  {
    title: "Responsive customer support",
    desc: "A local team that answers quickly and keeps you informed at every step.",
    icon: (
      <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
    ),
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="relative bg-white py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <span className="section-eyebrow">Why TIC TAC</span>
            <h2 className="mt-4 font-display text-3xl font-bold text-navy-900 sm:text-4xl md:text-5xl">
              The reasons our customers keep moving with us.
            </h2>
            <p className="mt-5 text-pretty text-base text-navy-600 sm:text-lg">
              We combine reliable transport, clear communication and local
              market understanding to make every delivery, journey and booking
              straightforward.
            </p>
            <div className="mt-8 rounded-2xl border border-navy-100 bg-navy-50/60 p-6">
              <p className="font-display text-lg font-semibold text-navy-900">
                &ldquo;We send shop stock from Dar es Salaam to Dodoma every
                week, and the communication has always been clear.&rdquo;
              </p>
              <p className="mt-3 text-sm font-semibold text-brand-600">
                — Retail trader, Kariakoo
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="grid gap-5 sm:grid-cols-2">
              {reasons.map((r) => (
                <div
                  key={r.title}
                  className="rounded-2xl border border-navy-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {r.icon}
                    </svg>
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-navy-900">
                    {r.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-600">
                    {r.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
