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
      "TIC TAC Logistic — Freight Forwarding, Clearing & Forwarding in Tanzania",
    template: "%s · TIC TAC Logistic",
  },
  description:
    "TIC TAC Logistic is a Tanzania-based freight forwarding, clearing and forwarding company with 10+ years of experience moving cargo across Tanzania, DR Congo, Zambia, Malawi and from China and global trade partners.",
  keywords: [
    "freight forwarding Tanzania",
    "clearing and forwarding Dar es Salaam",
    "logistics Tanzania",
    "customs clearance Dar es Salaam port",
    "cargo from China to Tanzania",
    "transit cargo DR Congo Zambia Malawi",
    "TIC TAC Logistic",
    "shipping Tanzania",
    "cross border trucking East Africa",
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
      "TIC TAC Logistic — Freight Forwarding & Clearing in Tanzania",
    description:
      "10+ years moving cargo across Tanzania, DR Congo, Zambia, Malawi and from China. Sea, air, road freight, customs clearance and warehousing from Dar es Salaam.",
    images: [
      {
        url: "/about.png",
        width: 1200,
        height: 630,
        alt: "TIC TAC Logistic — Global freight forwarding from Tanzania",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TIC TAC Logistic — Freight Forwarding in Tanzania",
    description:
      "Sea, air and road freight, customs clearance and cross-border logistics across Tanzania, DR Congo, Zambia, Malawi and China trade lanes.",
    images: ["/about.png"],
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
    "Freight forwarding, clearing and forwarding company based in Dar es Salaam, Tanzania with operations across DR Congo, Zambia, Malawi and trade lanes from China.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dar es Salaam",
    addressCountry: "TZ",
  },
  areaServed: ["Tanzania", "DR Congo", "Zambia", "Malawi", "China"],
  foundingDate: "2014",
  knowsAbout: [
    "Freight Forwarding",
    "Clearing and Forwarding",
    "Customs Clearance",
    "Ocean Freight",
    "Air Freight",
    "Road Freight",
    "Cross-Border Logistics",
    "Warehousing",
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
