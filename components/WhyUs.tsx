const reasons = [
  {
    title: "Decade-deep local knowledge",
    desc: "Ten years navigating Tanzania's port, customs and inland routes — we know the people, the paperwork and the pitfalls.",
    icon: (
      <path d="M12 2C7 2 4 6 4 10c0 6 8 12 8 12s8-6 8-12c0-4-3-8-8-8zm0 11a3 3 0 100-6 3 3 0 000 6z" />
    ),
  },
  {
    title: "Multi-modal under one roof",
    desc: "Sea, air, road, customs and warehousing — one accountable team, one invoice, one point of contact.",
    icon: <path d="M3 7l9-4 9 4-9 4-9-4zm0 5l9 4 9-4M3 17l9 4 9-4" />,
  },
  {
    title: "Cross-border specialists",
    desc: "TIR, COMESA and bilateral transit expertise into DRC, Zambia and Malawi keeps your cargo moving — not stuck at a border.",
    icon: <path d="M3 12h18M12 3v18M5 5l14 14M19 5L5 19" />,
  },
  {
    title: "Transparent communication",
    desc: "Status updates from booking to delivery. No black boxes, no surprises — just clarity at every milestone.",
    icon: (
      <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
    ),
  },
  {
    title: "Compliance first",
    desc: "Licensed clearing agents working strictly within TRA, TPA and TASAC frameworks — protecting your goods and your reputation.",
    icon: (
      <path d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4zM9 12l2 2 4-4" />
    ),
  },
  {
    title: "Built for trade with China",
    desc: "Dedicated buying-agent and consolidation services from Shanghai, Shenzhen, Guangzhou and Yiwu — and back to Dar.",
    icon: (
      <path d="M2 12h20M12 2c2.5 3 4 6.5 4 10s-1.5 7-4 10c-2.5-3-4-6.5-4-10s1.5-7 4-10z" />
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
              The reasons our clients keep shipping with us.
            </h2>
            <p className="mt-5 text-pretty text-base text-navy-600 sm:text-lg">
              We&apos;ve earned a decade of repeat business by being faster on
              the phone, sharper on the paperwork and more honest at the quay
              than the competition.
            </p>
            <div className="mt-8 rounded-2xl border border-navy-100 bg-navy-50/60 p-6">
              <p className="font-display text-lg font-semibold text-navy-900">
                &ldquo;Cargo arrived in Lubumbashi a full week ahead of schedule —
                TIC TAC handled customs in Dar like clockwork.&rdquo;
              </p>
              <p className="mt-3 text-sm font-semibold text-brand-600">
                — Procurement Lead, mining client (DRC)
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
