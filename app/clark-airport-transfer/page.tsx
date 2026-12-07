import { SeoLandingPage, buildSeoLandingMetadata } from "@/components/SeoLandingPage";
import { seoLandingPages } from "@/lib/seo-pages";

const data = seoLandingPages["clark-airport-transfer"];

export const metadata = buildSeoLandingMetadata(data);

export default function ClarkAirportTransferPage() {
  return <SeoLandingPage data={data} />;
}
