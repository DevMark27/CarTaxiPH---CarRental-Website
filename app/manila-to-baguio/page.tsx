import { SeoLandingPage, buildSeoLandingMetadata } from "@/components/SeoLandingPage";
import { seoLandingPages } from "@/lib/seo-pages";

const data = seoLandingPages["manila-to-baguio"];
export const metadata = buildSeoLandingMetadata(data);

export default function ManilaToBaguioPage() {
  return <SeoLandingPage data={data} />;
}
