import type { Metadata, Viewport } from "next";
import { Lexend, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const lexend = Lexend({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-lexend",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-source-sans",
  weight: ["300", "400", "500", "600", "700"],
});

const siteUrl = "https://tictaclogistic.co.tz";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "TIC TAC Logistic — Cargo, Car Hire & Bus Tickets in Tanzania",
    template: "%s · TIC TAC Logistic",
  },
  description:
    "TIC TAC Logistic is a Dar es Salaam-based transportation and logistics company offering cargo and parcel delivery, car hire, chauffeur services and intercity bus ticket booking across Tanzania.",
  keywords: [
    "cargo delivery Tanzania",
    "parcel delivery Dar es Salaam",
    "car hire Tanzania",
    "bus ticket booking Dar es Salaam",
    "door to door delivery Tanzania",
    "corporate logistics Tanzania",
    "TIC TAC Logistic",
    "transportation services Tanzania",
    "regional cargo Tanzania",
  ],
  authors: [{ name: "TIC TAC Logistic" }],
  creator: "TIC TAC Logistic",
  publisher: "TIC TAC Logistic",
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "TIC TAC Logistic",
    title:
      "TIC TAC Logistic — Cargo, Car Hire & Bus Tickets in Tanzania",
    description:
      "Reliable cargo and parcel delivery, car hire, chauffeur services and intercity bus ticket booking from Dar es Salaam to destinations across Tanzania.",
    images: [
      {
        url: "/images/about-cargo.jpg",
        width: 1200,
        height: 630,
        alt: "TIC TAC Logistic — Cargo, car hire and bus tickets across Tanzania",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TIC TAC Logistic — Cargo, Car Hire & Bus Tickets in Tanzania",
    description:
      "Cargo delivery, car hire and bus ticket booking from Dar es Salaam to regions across Tanzania.",
    images: ["/images/about-cargo.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/nav-logo.png",
    shortcut: "/nav-logo.png",
    apple: "/nav-logo.png",
  },
  category: "Logistics",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#1A2B6B" },
    { media: "(prefers-color-scheme: dark)", color: "#0B1640" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "TIC TAC Logistic",
  url: siteUrl,
  logo: `${siteUrl}/nav-logo.png`,
  description:
    "Dar es Salaam-based transportation and logistics company providing cargo and parcel delivery, car hire, chauffeur services and intercity bus ticket booking across Tanzania.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dar es Salaam",
    addressCountry: "TZ",
  },
  areaServed: "Tanzania",
  knowsAbout: [
    "Cargo Transportation",
    "Parcel Delivery",
    "Door-to-Door Delivery",
    "Car Hire",
    "Chauffeur Services",
    "Bus Ticket Booking",
    "Corporate Logistics",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${lexend.variable} ${sourceSans.variable}`}>
      <body className="min-h-screen overflow-x-hidden bg-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        {children}
      </body>
    </html>
  );
}
