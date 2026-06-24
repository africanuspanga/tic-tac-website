import Link from "next/link";

const options = [
  {
    title: "Send Cargo",
    desc: "Parcels, luggage and commercial goods to regions across Tanzania.",
    icon: (
      <path d="M3 16h13V7H3v9zm13-6h3l2 3v4h-5M5 19a2 2 0 100-4 2 2 0 000 4zm11 0a2 2 0 100-4 2 2 0 000 4z" />
    ),
    href: "#contact",
  },
  {
    title: "Door-to-Door Delivery",
    desc: "We collect from you and deliver straight to the recipient.",
    icon: <path d="M3 21h18M5 21V12l7-5 7 5v9M9 21v-6h6v6" />,
    href: "#contact",
  },
  {
    title: "Hire a Car",
    desc: "Daily, weekly or monthly rentals with optional professional driver.",
    icon: (
      <path d="M5 17h11V9H5v8zm11-6h2l2 3v3h-4M7 19a2 2 0 100-4 2 2 0 000 4zm9 0a2 2 0 100-4 2 2 0 000 4z" />
    ),
    href: "#contact",
  },
  {
    title: "Book a Bus Ticket",
    desc: "Intercity tickets at official prices, with route and schedule help.",
    icon: <path d="M4 18h16V6H4v12zm3-9h10M7 15h2m8 0h2" />,
    href: "#contact",
  },
];

export default function QuickServices() {
  return (
    <section className="relative z-10 -mt-8 pb-8 sm:-mt-12 sm:pb-12">
      <div className="container-x">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {options.map((o) => (
            <Link
              key={o.title}
              href={o.href}
              className="group relative overflow-hidden rounded-2xl border border-navy-100 bg-white p-6 shadow-lg shadow-navy-900/5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-500 group-hover:text-white">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {o.icon}
                </svg>
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-navy-900">
                {o.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-navy-600">
                {o.desc}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition-colors group-hover:text-brand-700">
                Get started
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M4 10h12m0 0l-4-4m4 4l-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
