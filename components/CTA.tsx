import Link from "next/link";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-20 text-white sm:py-24">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_30%,rgba(242,101,34,0.35),transparent_55%),radial-gradient(circle_at_80%_70%,rgba(31,42,107,0.6),transparent_55%)]" />
      <div className="absolute inset-0 -z-10 bg-grid-pattern bg-[size:48px_48px] opacity-15" />

      <div className="container-x">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 text-center md:flex-row md:gap-12 md:text-left">
          <div className="flex-1">
            <h2 className="font-display text-3xl font-bold sm:text-4xl md:text-5xl">
              Ready to move your cargo with a partner who answers the phone?
            </h2>
            <p className="mt-4 text-pretty text-base text-white/75 sm:text-lg">
              Tell us your route and your cargo — we&apos;ll come back with a
              competitive, all-in quote and a clear plan to get it moving.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
            <Link href="#contact" className="btn-primary">
              Get a Free Quote
            </Link>
            <Link href="#services" className="btn-ghost-white">
              Browse services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
