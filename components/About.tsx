import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="absolute -left-32 top-20 -z-10 h-72 w-72 rounded-full bg-brand-100 blur-3xl" />
      <div className="absolute -right-32 bottom-10 -z-10 h-80 w-80 rounded-full bg-navy-100 blur-3xl" />

      <div className="container-x grid items-center gap-16 lg:grid-cols-2">
        <div className="relative">
          <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-br from-brand-500/15 via-transparent to-navy-700/20 blur-2xl" />
          <div className="relative overflow-hidden rounded-3xl border border-navy-100 shadow-2xl">
            <Image
              src="/about.png"
              alt="Cargo ship, freight truck and air cargo at port — global logistics handled by TIC TAC Logistic"
              width={1200}
              height={800}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-navy-950/60 to-transparent" />
          </div>

          <div className="absolute -bottom-6 -right-4 hidden w-64 rounded-2xl border border-navy-100 bg-white p-5 shadow-2xl sm:block">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500 text-white">
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-6z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-navy-900">10+</p>
                <p className="text-xs uppercase tracking-wider text-navy-500">
                  Years of trusted service
                </p>
              </div>
            </div>
          </div>

          <div className="absolute -left-4 -top-4 hidden w-48 rotate-[-3deg] rounded-2xl bg-navy-900 p-4 text-white shadow-navy-glow sm:block">
            <p className="text-xs uppercase tracking-wider text-brand-300">Headquarters</p>
            <p className="mt-1 font-display text-lg font-semibold">
              Dar es Salaam, Tanzania
            </p>
          </div>
        </div>

        <div>
          <span className="section-eyebrow">About TIC TAC Logistic</span>
          <h2 className="mt-4 font-display text-3xl font-bold text-navy-900 sm:text-4xl md:text-5xl">
            A decade of moving Tanzania&apos;s trade — to the world.
          </h2>
          <p className="mt-5 text-pretty text-base text-navy-700 sm:text-lg">
            Founded and rooted in Dar es Salaam, TIC TAC Logistic has spent over
            ten years engineering reliable freight forwarding, clearing and
            forwarding solutions for importers, exporters and project owners
            across East and Central Africa. We move cargo from the port of Dar
            es Salaam to inland markets in DR Congo, Zambia, Malawi and beyond
            — and bring goods home from China and the world&apos;s major trade hubs.
          </p>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              {
                t: "Licensed Clearing Agents",
                d: "Fully compliant with TRA, TPA and TASAC requirements.",
              },
              {
                t: "Global Trade Partners",
                d: "Verified agents in China, UAE, Europe and Southern Africa.",
              },
              {
                t: "End-to-End Visibility",
                d: "Track every milestone from origin to final delivery.",
              },
              {
                t: "Owner-Led Operations",
                d: "Hands-on team that picks up the phone — every time.",
              },
            ].map((item) => (
              <li
                key={item.t}
                className="flex gap-3 rounded-2xl border border-navy-100 bg-navy-50/40 p-4"
              >
                <span className="mt-0.5 flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-brand-500 text-white">
                  <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <div>
                  <p className="font-display font-semibold text-navy-900">{item.t}</p>
                  <p className="mt-1 text-sm text-navy-600">{item.d}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="#contact" className="btn-primary">
              Talk to our team
            </Link>
            <Link href="#services" className="btn-secondary">
              See our services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
