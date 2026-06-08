"use client";

import { useState } from "react";

type Status = "idle" | "submitting" | "success";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    await new Promise((r) => setTimeout(r, 900));
    setStatus("success");
    (e.currentTarget as HTMLFormElement).reset();
    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-navy-50/60 py-24 sm:py-32"
    >
      <div className="absolute -left-32 top-20 -z-10 h-72 w-72 rounded-full bg-brand-100/80 blur-3xl" />
      <div className="absolute -right-32 bottom-10 -z-10 h-80 w-80 rounded-full bg-navy-200/60 blur-3xl" />

      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">Contact us</span>
          <h2 className="mt-4 font-display text-3xl font-bold text-navy-900 sm:text-4xl md:text-5xl">
            Let&apos;s plan your next shipment.
          </h2>
          <p className="mt-5 text-pretty text-base text-navy-600 sm:text-lg">
            Send us a quick brief — we&apos;ll come back fast with a quote and
            a clear next step.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-2">
            {[
              {
                t: "Head office",
                v: "Dar es Salaam, Tanzania",
                icon: (
                  <path d="M12 22s8-7.5 8-13a8 8 0 10-16 0c0 5.5 8 13 8 13zm0-10a3 3 0 100-6 3 3 0 000 6z" />
                ),
              },
              {
                t: "Operations",
                v: "24/7 booking & shipment support",
                icon: (
                  <path d="M12 8v4l3 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                ),
              },
              {
                t: "Coverage",
                v: "Tanzania · DRC · Zambia · Malawi · China",
                icon: <path d="M2 12h20M12 2c2.5 3 4 6.5 4 10s-1.5 7-4 10c-2.5-3-4-6.5-4-10s1.5-7 4-10z" />,
              },
              {
                t: "Modes",
                v: "Sea · Air · Road · Customs · Warehousing",
                icon: <path d="M3 7l9-4 9 4-9 4-9-4zm0 5l9 4 9-4M3 17l9 4 9-4" />,
              },
            ].map((item) => (
              <div
                key={item.t}
                className="flex items-start gap-4 rounded-2xl border border-navy-100 bg-white p-5 shadow-sm"
              >
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-brand-500 text-white">
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {item.icon}
                  </svg>
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-navy-500">
                    {item.t}
                  </p>
                  <p className="mt-1 font-display text-base font-semibold text-navy-900">
                    {item.v}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-navy-100 bg-white p-6 shadow-xl sm:p-8 lg:col-span-3"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="name" label="Full name" required>
                <input
                  id="name"
                  name="name"
                  required
                  type="text"
                  autoComplete="name"
                  className="input-base"
                  placeholder="Jane Doe"
                />
              </Field>
              <Field id="company" label="Company">
                <input
                  id="company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  className="input-base"
                  placeholder="Your company"
                />
              </Field>
              <Field id="email" label="Email" required>
                <input
                  id="email"
                  name="email"
                  required
                  type="email"
                  autoComplete="email"
                  className="input-base"
                  placeholder="you@company.com"
                />
              </Field>
              <Field id="phone" label="Phone / WhatsApp">
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  className="input-base"
                  placeholder="+255 …"
                />
              </Field>
              <Field id="service" label="Service" required>
                <select id="service" name="service" required className="input-base">
                  <option value="">Select a service…</option>
                  <option>Ocean Freight</option>
                  <option>Air Freight</option>
                  <option>Road / Cross-Border</option>
                  <option>Customs Clearance</option>
                  <option>Warehousing &amp; 3PL</option>
                  <option>Project Cargo</option>
                  <option>China–Tanzania Lane</option>
                </select>
              </Field>
              <Field id="route" label="Route (origin → destination)">
                <input
                  id="route"
                  name="route"
                  type="text"
                  className="input-base"
                  placeholder="Shenzhen → Lubumbashi"
                />
              </Field>
              <Field id="message" label="Cargo details" required className="sm:col-span-2">
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  className="input-base resize-y"
                  placeholder="Type of cargo, weight/CBM, target dates, anything else we should know."
                />
              </Field>
            </div>

            <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-navy-500">
                By submitting you agree to be contacted about your enquiry.
              </p>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="btn-primary w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "submitting"
                  ? "Sending…"
                  : status === "success"
                  ? "Sent — we'll be in touch"
                  : "Send enquiry"}
                {status !== "success" && (
                  <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path d="M4 10h12m0 0l-4-4m4 4l-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            </div>

            {status === "success" && (
              <p
                role="status"
                className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700"
              >
                Thanks — your enquiry has been received. Our team will reply within one business day.
              </p>
            )}
          </form>
        </div>
      </div>

      <style>{`
        .input-base {
          width: 100%;
          border-radius: 0.75rem;
          border: 1px solid rgb(214 219 236);
          background: white;
          padding: 0.75rem 1rem;
          font-size: 0.9rem;
          color: rgb(11 22 64);
          transition: all 200ms;
        }
        .input-base::placeholder { color: rgb(122 134 184); }
        .input-base:focus {
          outline: none;
          border-color: rgb(242 101 34);
          box-shadow: 0 0 0 4px rgba(242,101,34,0.12);
        }
      `}</style>
    </section>
  );
}

function Field({
  id,
  label,
  required,
  className,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-700"
      >
        {label}
        {required && <span className="ml-1 text-brand-500">*</span>}
      </label>
      {children}
    </div>
  );
}
