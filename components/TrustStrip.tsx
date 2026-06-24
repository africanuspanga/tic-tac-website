const partners = [
  "CARGO DELIVERY",
  "DOOR-TO-DOOR",
  "CAR HIRE",
  "BUS TICKETS",
  "CORPORATE LOGISTICS",
  "DAR ES SALAAM",
  "COUNTRYWIDE COVERAGE",
  "24/7 SUPPORT",
];

export default function TrustStrip() {
  return (
    <section
      aria-label="Service categories"
      className="border-y border-navy-100 bg-white py-6"
    >
      <div className="container-x">
        <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[0.22em] text-navy-500">
          One company. Every journey and delivery.
        </p>
        <div className="mask-fade-edges relative overflow-hidden">
          <div className="flex w-max animate-marquee items-center gap-12">
            {[...partners, ...partners].map((p, i) => (
              <span
                key={`${p}-${i}`}
                className="select-none whitespace-nowrap font-display text-sm font-semibold tracking-[0.18em] text-navy-700/70"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
