import Image from "next/image";
import Link from "next/link";

const cols = [
  {
    title: "Services",
    links: [
      "Cargo & Parcel Transportation",
      "Door-to-Door Delivery",
      "Car Hire & Chauffeur Services",
      "Bus Ticket Booking",
      "Corporate Logistics",
    ],
  },
  {
    title: "Routes",
    links: [
      "Dar — Dodoma",
      "Dar — Morogoro",
      "Dar — Arusha",
      "Dar — Mwanza",
      "Dar — Mbeya",
      "Dar — Tanga",
    ],
  },
  {
    title: "Company",
    links: ["About us", "Why TIC TAC", "Fleet", "How we work", "Contact"],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white">
      <div className="absolute inset-0 -z-10 bg-grid-pattern bg-[size:48px_48px] opacity-10" />
      <div className="absolute -top-32 left-1/2 -z-10 h-72 w-[60%] -translate-x-1/2 rounded-full bg-brand-500/15 blur-3xl" />

      <div className="container-x pb-10 pt-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="#home" aria-label="TIC TAC Logistic — Home" className="inline-block">
              <Image
                src="/footer-logo.png"
                alt="TIC TAC Logistic"
                width={220}
                height={70}
                className="h-14 w-auto"
              />
            </Link>
            <p className="mt-5 max-w-md text-pretty text-sm leading-relaxed text-white/70">
              A Dar es Salaam-based transportation and logistics company
              providing cargo delivery, parcel transportation, car hire and
              travel-booking support across Tanzania.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              {["Cargo", "Car Hire", "Bus Tickets", "Door-to-Door", "Corporate"].map((m) => (
                <span
                  key={m}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/80"
                >
                  {m}
                </span>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-3">
              {[
                {
                  l: "LinkedIn",
                  d: "M4 4h4v16H4V4zm6 0h3.8v2.2h.1c.5-1 1.9-2.2 3.9-2.2 4.2 0 5 2.7 5 6.3V20h-4v-7.1c0-1.7 0-3.9-2.4-3.9s-2.7 1.8-2.7 3.7V20h-4V4z",
                },
                {
                  l: "WhatsApp",
                  d: "M20 12a8 8 0 11-15.3 3.3L4 20l4.8-1.3A8 8 0 0120 12zm-8-6a6 6 0 00-5.1 9l-.7 2.6 2.7-.7A6 6 0 1012 6zm3.5 7.5c-.2-.1-1.2-.6-1.4-.6s-.3-.1-.4.1l-.6.6c-.1.1-.2.1-.4 0-.6-.3-1.2-.7-1.7-1.3-.1-.2-.1-.3 0-.4l.4-.5c.1-.1.1-.2.1-.4 0-.1-.4-1-.5-1.4-.1-.4-.2-.3-.3-.3h-.3c-.1 0-.3 0-.4.2-.2.2-.6.6-.6 1.6s.7 1.9.8 2c.1.2 1.3 2 3.2 2.8.4.2.8.3 1 .4.4.1.8.1 1.1 0 .3-.1 1-.4 1.2-.8.1-.4.1-.7.1-.8 0-.1-.1-.2-.2-.2z",
                },
                {
                  l: "Facebook",
                  d: "M14 7h3V4h-3a4 4 0 00-4 4v2H8v3h2v7h3v-7h3l1-3h-4V8c0-.6.4-1 1-1z",
                },
                {
                  l: "Instagram",
                  d: "M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zm5 5a4 4 0 100 8 4 4 0 000-8zm0 2a2 2 0 110 4 2 2 0 010-4zm5-3.5a1 1 0 100 2 1 1 0 000-2z",
                },
              ].map((s) => (
                <a
                  key={s.l}
                  href="#"
                  aria-label={s.l}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-colors hover:bg-brand-500 hover:text-white"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d={s.d} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-7">
            {cols.map((c) => (
              <div key={c.title}>
                <p className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-brand-300">
                  {c.title}
                </p>
                <ul className="mt-4 space-y-3 text-sm">
                  {c.links.map((l) => (
                    <li key={l}>
                      <Link
                        href="#contact"
                        className="text-white/70 transition-colors hover:text-white"
                      >
                        {l}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center">
          <a
            href="https://www.driftmark.co.tz/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/50 hover:text-white/50 no-underline"
          >
            © {year} TIC TAC Logistic. All rights reserved.
          </a>
          <p>Cargo · Car Hire · Bus Tickets · Dar es Salaam, Tanzania</p>
        </div>
      </div>
    </footer>
  );
}
