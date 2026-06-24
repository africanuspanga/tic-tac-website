import Image from "next/image";
import Link from "next/link";

const services = [
  {
    title: "Cargo & Parcel Transportation",
    desc: "Reliable movement of parcels, luggage, commercial goods and bulk cargo from Dar es Salaam to towns across Tanzania.",
    img: "/images/service-cargo.jpg",
    icon: (
      <path d="M3 16h13V7H3v9zm13-6h3l2 3v4h-5M5 19a2 2 0 100-4 2 2 0 000 4zm11 0a2 2 0 100-4 2 2 0 000 4z" />
    ),
  },
  {
    title: "Door-to-Door Delivery",
    desc: "Convenient parcel collection and delivery from the sender’s location straight to the recipient.",
    img: "/images/service-door.jpg",
    icon: <path d="M3 21h18M5 21V12l7-5 7 5v9M9 21v-6h6v6" />,
  },
  {
    title: "Car Hire & Chauffeur Services",
    desc: "Clean, comfortable vehicles for business, personal travel, events and long-distance journeys — with optional driver.",
    img: "/images/service-car.jpg",
    icon: (
      <path d="M5 17h11V9H5v8zm11-6h2l2 3v3h-4M7 19a2 2 0 100-4 2 2 0 000 4zm9 0a2 2 0 100-4 2 2 0 000 4z" />
    ),
  },
  {
    title: "Bus Ticket Booking",
    desc: "Fast intercity bus-ticket booking with route guidance, schedule help and official operator pricing.",
    img: "/images/service-bus.jpg",
    icon: <path d="M4 18h16V6H4v12zm3-9h10M7 15h2m8 0h2" />,
  },
  {
    title: "Corporate Logistics",
    desc: "Recurring cargo transport, long-term vehicle hire, event transport and dedicated account support for businesses.",
    img: "/images/service-corporate.jpg",
    icon: <path d="M3 21h18M5 21V10l7-4 7 4v11M9 21v-6h6v6" />,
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
            One partner. Every move. Across Tanzania.
          </h2>
          <p className="mt-5 text-pretty text-base text-navy-600 sm:text-lg">
            From parcels and car hire to bus tickets and corporate logistics,
            we provide dependable transport services built for individuals,
            traders and businesses.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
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
                  Request a quote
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
