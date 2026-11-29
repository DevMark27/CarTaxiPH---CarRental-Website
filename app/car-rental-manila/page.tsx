import { SeoLandingPage, buildSeoLandingMetadata } from "@/components/SeoLandingPage";
import { seoLandingPages } from "@/lib/seo-pages";

const data = seoLandingPages["car-rental-manila"];
export const metadata = buildSeoLandingMetadata(data);

export default function CarRentalManilaPage() {
  return <SeoLandingPage data={data} />;
}
