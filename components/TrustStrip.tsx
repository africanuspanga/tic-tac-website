const partners = [
  "DAR ES SALAAM PORT",
  "TRA · TANZANIA REVENUE",
  "TPA · PORTS AUTHORITY",
  "TASAC",
  "FIATA NETWORK",
  "ISO 9001 PROCESSES",
  "CHINA TRADE LANE",
  "EAC CROSS-BORDER",
];

export default function TrustStrip() {
  return (
    <section
      aria-label="Trusted networks and certifications"
      className="border-y border-navy-100 bg-white py-6"
    >
      <div className="container-x">
        <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[0.22em] text-navy-500">
          Operating across regulated networks &amp; trade lanes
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
