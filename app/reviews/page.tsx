import type { Metadata } from "next";
import { ReviewsPageClient } from "@/components/reviews/ReviewsPageClient";
import { SAMPLE_REVIEWS } from "@/lib/sample-reviews";

const REVIEWS_TITLE = "Customer Reviews & Feedback | CartaxiPH";
const REVIEWS_DESCRIPTION =
  "Read sample customer stories and trip feedback across Metro Manila, Pampanga, Baguio, Batangas, and Tagaytay with CartaxiPH.";

export const metadata: Metadata = {
  title: {
    absolute: REVIEWS_TITLE,
  },
  description: REVIEWS_DESCRIPTION,
  alternates: {
    canonical: "/reviews",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: "https://www.cartaxiph.com/reviews",
    siteName: "CartaxiPH",
    title: REVIEWS_TITLE,
    description: REVIEWS_DESCRIPTION,
    images: [
      {
        url: "/images/scenes/hero.jpg",
        width: 1200,
        height: 630,
        alt: REVIEWS_TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: REVIEWS_TITLE,
    description: REVIEWS_DESCRIPTION,
    images: ["/images/scenes/hero.jpg"],
  },
};

export default function ReviewsPage() {
  return <ReviewsPageClient reviews={SAMPLE_REVIEWS} />;
}
