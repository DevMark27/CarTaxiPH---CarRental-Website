import { SeoLandingPage, buildSeoLandingMetadata } from "@/components/SeoLandingPage";
import { seoLandingPages } from "@/lib/seo-pages";

const data = seoLandingPages["pampanga-to-baguio"];

export const metadata = buildSeoLandingMetadata(data);

export default function PampangaToBaguioPage() {
  return <SeoLandingPage data={data} />;
}
