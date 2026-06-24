import Image from "next/image";

const fleet = [
  {
    title: "SUVs & 4x4s",
    desc: "Toyota Land Cruiser, Prado and similar — ideal for town trips, events and upcountry travel.",
    img: "/images/service-car.jpg",
  },
  {
    title: "Executive & Saloon Cars",
    desc: "Comfortable, well-maintained saloons for corporate travel, airport transfers and daily hire.",
    img: "/images/chauffeur.jpg",
  },
  {
    title: "Minivans & Shuttles",
    desc: "Toyota Alphard, Noah and Hiace options for groups, families and staff transport.",
    img: "/images/airport-transfer.jpg",
  },
  {
    title: "Cargo Trucks & Vans",
    desc: "Vehicles sized for parcels, commercial goods and bulk cargo on regional routes.",
    img: "/images/pickup-driver.jpg",
  },
];

export default function Fleet() {
  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">Fleet</span>
          <h2 className="mt-4 font-display text-3xl font-bold text-navy-900 sm:text-4xl md:text-5xl">
            Clean, reliable vehicles for every need.
          </h2>
          <p className="mt-5 text-pretty text-base text-navy-600 sm:text-lg">
            From personal car hire to cargo vans and corporate shuttles, our
            fleet is maintained and ready for the road.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {fleet.map((f) => (
            <article
              key={f.title}
              className="group relative overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={f.img}
                  alt={f.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-900/30 to-transparent" />
                <h3 className="absolute bottom-4 left-4 font-display text-lg font-semibold text-white">
                  {f.title}
                </h3>
              </div>
              <div className="p-5">
                <p className="text-sm leading-relaxed text-navy-600">{f.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
