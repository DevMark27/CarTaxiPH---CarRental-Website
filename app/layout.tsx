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
const DEFAULT_TITLE = "CarTaxiPH | Car Rental with Driver for Trips & Travel";
const DEFAULT_DESCRIPTION =
  "Book reliable car rental services with CarTaxiPH for family trips, airport transfers, out-of-town travel, and more. Explore vehicles and request your booking today.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${site.name}`,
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
    siteName: site.name,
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
      name: "CarTaxiPH",
      alternateName: ["CarTaxi PH", "CartaxiPH"],
      description: DEFAULT_DESCRIPTION,
      inLanguage: "en-PH",
    },
    {
      "@type": ["AutoRental", "Organization"],
      "@id": `${SITE_URL}/#organization`,
      name: "CarTaxiPH",
      alternateName: "CarTaxi PH",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/vehicles/badgeLogo.png`,
      },
      image: `${SITE_URL}/images/scenes/Background.jpg`,
      description: site.description,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Pasay City",
        addressRegion: "Metro Manila",
        addressCountry: "PH",
      },
      areaServed: {
        "@type": "Country",
        name: "Philippines",
      },
      openingHours: "Mo-Su 06:00-22:00",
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
