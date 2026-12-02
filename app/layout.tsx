import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://www.cartaxiph.com";
const DEFAULT_TITLE = "Affordable Car Rental in the Philippines | CartaxiPH";
const DEFAULT_DESCRIPTION =
  "Discover affordable, budget-friendly car rental and transportation in the Philippines with CartaxiPH. Convenient rides for family, friends, and business trips.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "CartaxiPH",
  title: {
    default: DEFAULT_TITLE,
    template: "%s | CartaxiPH",
  },
  description: DEFAULT_DESCRIPTION,
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: SITE_URL,
    siteName: "CartaxiPH",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: "/images/scenes/Background.jpg",
        width: 1200,
        height: 630,
        alt: DEFAULT_TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: ["/images/scenes/Background.jpg"],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "CartaxiPH",
      alternateName: ["CarTaxiPH", "CarTaxi PH"],
      description: DEFAULT_DESCRIPTION,
      inLanguage: "en-PH",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
    {
      "@type": ["AutoRental", "Organization"],
      "@id": `${SITE_URL}/#organization`,
      name: "CartaxiPH",
      alternateName: ["CarTaxiPH", "CarTaxi PH"],
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/vehicles/badgeLogo.png`,
      },
      image: `${SITE_URL}/images/scenes/Background.jpg`,
      email: site.email,
      description: site.description,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Pasay City",
        addressRegion: "Metro Manila",
        addressCountry: "PH",
      },
      areaServed: [
        { "@type": "City", name: "Manila" },
        { "@type": "AdministrativeArea", name: "Pampanga" },
        { "@type": "City", name: "Baguio" },
        { "@type": "AdministrativeArea", name: "Batangas" },
        { "@type": "City", name: "Tagaytay" },
        { "@type": "Country", name: "Philippines" },
      ],
      openingHours: "Mo-Su 00:00-23:59",
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-PH"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white font-sans text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
