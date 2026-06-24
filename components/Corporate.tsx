import Image from "next/image";
import Link from "next/link";

const features = [
  "Recurring cargo transportation",
  "Contract delivery services",
  "Dedicated account support",
  "Bulk shipment handling",
  "Long-term vehicle rental",
  "Event and staff transportation",
  "Monthly invoicing",
  "Customized logistics arrangements",
];

export default function Corporate() {
  return (
    <section className="relative overflow-hidden bg-navy-50/60 py-24 sm:py-32">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative order-2 lg:order-1">
            <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-br from-navy-500/10 via-transparent to-brand-500/10 blur-2xl" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-navy-100 shadow-2xl">
              <Image
                src="/images/business-packing.jpg"
                alt="Small business owner preparing products for delivery"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 to-transparent" />
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <span className="section-eyebrow">Corporate Solutions</span>
            <h2 className="mt-4 font-display text-3xl font-bold text-navy-900 sm:text-4xl md:text-5xl">
              Business-ready logistics support.
            </h2>
            <p className="mt-5 text-pretty text-base text-navy-700 sm:text-lg">
              Flexible transportation and logistics support for companies,
              institutions, traders and growing businesses. We build arrangements
              that fit your schedule, volume and budget.
            </p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm font-medium text-navy-800">
                  <span className="flex h-5 w-5 flex-none items-center justify-center rounded-full bg-brand-500 text-white">
                    <svg className="h-3 w-3" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                      <path d="M2 6.5l2.5 2.5L10 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <Link href="#contact" className="btn-primary">
                Open a corporate account
                <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M4 10h12m0 0l-4-4m4 4l-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
