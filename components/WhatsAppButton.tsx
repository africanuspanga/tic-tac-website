"use client";

import Image from "next/image";

// Replace with the company WhatsApp number in international format.
// Example: "255712345678" (no +, no spaces, no dashes)
const WHATSAPP_NUMBER = "255758927777";

export default function WhatsAppButton() {
  const href = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20TIC%20TAC%2C%20I%20would%20like%20to%20enquire%20about%20your%20services.`
    : "#contact";

  return (
    <a
      href={href}
      aria-label="Chat with us on WhatsApp"
      title="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full bg-white p-2 pr-5 shadow-2xl shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2"
    >
      <span className="relative h-12 w-12 flex-none overflow-hidden rounded-full">
        <Image
          src="/images/whatsapp-icon.png"
          alt="WhatsApp"
          fill
          sizes="48px"
          className="object-cover"
        />
      </span>
      <span className="hidden text-sm font-semibold text-navy-900 sm:inline">
        Chat on WhatsApp
      </span>
    </a>
  );
}
