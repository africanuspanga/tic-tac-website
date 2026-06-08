import Image from "next/image";
import Link from "next/link";

const services = [
  {
    title: "Ocean Freight",
    desc: "FCL, LCL and break-bulk shipping through the Port of Dar es Salaam, with optimized routings from China, the Gulf, Europe and Asia.",
    img: "/services/ocean-freight.jpg",
    icon: (
      <path d="M3 18c2 1.5 4 1.5 6 0s4-1.5 6 0 4 1.5 6 0M5 16l1-5h12l1 5M7 11V7h10v4M11 7V4h2v3" />
    ),
  },
  {
    title: "Air Freight",
    desc: "Express and consolidated airfreight via Julius Nyerere International for time-sensitive cargo, perishables and high-value goods.",
    img: "/services/air-freight.jpg",
    icon: <path d="M3 17l18-7-9 13-2-6-7-0z" />,
  },
  {
    title: "Road & Cross-Border",
    desc: "Owned and partner truck fleets serving DR Congo, Zambia, Malawi, Burundi, Rwanda and Uganda with secure transit.",
    img: "/services/road-freight.jpg",
    icon: (
      <path d="M3 16h12V7H3v9zm12-6h3l3 4v2h-6m-8 3a2 2 0 100-4 2 2 0 000 4zm11 0a2 2 0 100-4 2 2 0 000 4z" />
    ),
  },
  {
    title: "Customs Clearance",
    desc: "Licensed clearing and forwarding at TRA, TPA and TASAC. Tariff classification, duty assessment and bonded movements.",
    img: "/services/customs.jpg",
    icon: (
      <path d="M5 10l7-6 7 6v9a2 2 0 01-2 2H7a2 2 0 01-2-2v-9zm5 4h4" />
    ),
  },
  {
    title: "Warehousing & 3PL",
    desc: "Secure bonded and general warehousing in Dar es Salaam with inventory, pick-pack and last-mile distribution.",
    img: "/services/warehousing.jpg",
    icon: <path d="M3 21V8l9-5 9 5v13M9 21v-7h6v7M3 21h18" />,
  },
  {
    title: "Project Cargo",
    desc: "Mining, energy and construction logistics — abnormal loads, route surveys and end-to-end project management.",
    img: "/services/project-cargo.jpg",
    icon: (
      <path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6" />
    ),
  },
  {
    title: "China–Tanzania Lane",
    desc: "Dedicated buying-agent, consolidation and door-to-door service from Guangzhou, Shenzhen, Shanghai and Yiwu.",
    img: "/services/cross-border.jpg",
    icon: <path d="M4 12h16M12 4v16M4 4l16 16M20 4L4 20" />,
  },
  {
    title: "Supply Chain Advisory",
    desc: "Route optimization, Incoterm strategy and total-landed-cost modelling for importers and exporters.",
    img: "/services/supply-chain.jpg",
    icon: (
      <path d="M4 7h7l2 3h7v9a2 2 0 01-2 2H4V7zM4 7V5a2 2 0 012-2h5l2 2" />
    ),
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-navy-50/60 py-24 sm:py-32"
    >
      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-navy-200 to-transparent" />

      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">Our Services</span>
          <h2 className="mt-4 font-display text-3xl font-bold text-navy-900 sm:text-4xl md:text-5xl">
            One partner. Every mode. Every border.
          </h2>
          <p className="mt-5 text-pretty text-base text-navy-600 sm:text-lg">
            From the quayside in Dar es Salaam to inland depots in Lubumbashi,
            Lusaka, Lilongwe and beyond — we engineer the move so you can focus
            on the trade.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <article
              key={s.title}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={s.img}
                  alt={`${s.title} — TIC TAC Logistic service`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-900/20 to-transparent" />
                <span className="absolute left-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/95 text-brand-600 backdrop-blur-sm">
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {s.icon}
                  </svg>
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-2 p-5">
                <h3 className="font-display text-lg font-semibold text-navy-900">
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed text-navy-600">{s.desc}</p>
                <Link
                  href="#contact"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700"
                >
                  Get a quote
                  <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path d="M4 10h12m0 0l-4-4m4 4l-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
