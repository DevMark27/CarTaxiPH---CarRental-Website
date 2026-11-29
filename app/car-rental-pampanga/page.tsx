import { SeoLandingPage, buildSeoLandingMetadata } from "@/components/SeoLandingPage";
import { seoLandingPages } from "@/lib/seo-pages";

const data = seoLandingPages["car-rental-pampanga"];
export const metadata = buildSeoLandingMetadata(data);

export default function CarRentalPampangaPage() {
  return <SeoLandingPage data={data} />;
}
