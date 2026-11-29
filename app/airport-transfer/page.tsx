import { SeoLandingPage, buildSeoLandingMetadata } from "@/components/SeoLandingPage";
import { seoLandingPages } from "@/lib/seo-pages";

const data = seoLandingPages["airport-transfer"];
export const metadata = buildSeoLandingMetadata(data);

export default function AirportTransferPage() {
  return <SeoLandingPage data={data} />;
}
