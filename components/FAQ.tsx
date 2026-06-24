"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Which regions do you serve?",
    a: "We operate from Dar es Salaam to towns across Tanzania, including Morogoro, Dodoma, Moshi, Boma Ng’ombe, Arusha, Mwanza, Mbeya, Iringa, Tanga and Singida. We can also arrange transport beyond these routes on request.",
  },
  {
    q: "How is cargo pricing calculated?",
    a: "Pricing is based on the type of goods, size, weight, destination and service level. We provide a clear quotation before you book so there are no surprises.",
  },
  {
    q: "Do you collect parcels from customers?",
    a: "Yes. Where door-to-door delivery is available, we can collect from your home or business and deliver directly to the recipient.",
  },
  {
    q: "How long does delivery take?",
    a: "Transit time depends on the route and service selected. We give you an estimated delivery window when you request a quote.",
  },
  {
    q: "What items are prohibited?",
    a: "We do not transport dangerous goods, illegal items, perishables without proper arrangement, or anything that violates Tanzanian transport regulations. Ask us if you are unsure.",
  },
  {
    q: "How does the receiver collect the parcel?",
    a: "The receiver is notified when the cargo arrives and can collect it from the agreed branch or receive it directly if door-to-door was arranged.",
  },
  {
    q: "Can businesses open a corporate account?",
    a: "Yes. We offer recurring cargo transport, long-term vehicle hire, event transport, monthly invoicing and dedicated account support for companies and institutions.",
  },
  {
    q: "Are your rental cars available with drivers?",
    a: "Yes. You can hire a vehicle self-drive or request a professional chauffeur for airport transfers, events, corporate travel and long-distance trips.",
  },
  {
    q: "Can I extend a car rental?",
    a: "Extensions are possible depending on availability. Contact us as early as possible and we will confirm the new arrangement.",
  },
  {
    q: "Are bus tickets sold at official prices?",
    a: "Yes. We issue intercity bus tickets at official operator prices and help you choose the right route and departure time.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">FAQs</span>
          <h2 className="mt-4 font-display text-3xl font-bold text-navy-900 sm:text-4xl md:text-5xl">
            Common questions, clear answers.
          </h2>
          <p className="mt-5 text-pretty text-base text-navy-600 sm:text-lg">
            Everything you need to know before sending cargo, hiring a vehicle
            or booking a bus ticket.
          </p>
        </div>

        <div className="mt-14 mx-auto max-w-3xl divide-y divide-navy-100 rounded-3xl border border-navy-100 bg-white px-2 shadow-xl">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="py-2">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 rounded-2xl px-4 py-4 text-left transition-colors hover:bg-navy-50/60"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-base font-semibold text-navy-900 sm:text-lg">
                    {item.q}
                  </span>
                  <span className={`flex h-8 w-8 flex-none items-center justify-center rounded-full border border-navy-200 bg-white text-navy-700 transition-transform ${isOpen ? "rotate-180" : ""}`}>
                    <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path d="M5 7l5 5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-96" : "max-h-0"}`}
                >
                  <p className="px-4 pb-4 text-sm leading-relaxed text-navy-600 sm:text-base">
                    {item.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
