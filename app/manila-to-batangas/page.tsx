import { SeoLandingPage, buildSeoLandingMetadata } from "@/components/SeoLandingPage";
import { seoLandingPages } from "@/lib/seo-pages";

const data = seoLandingPages["manila-to-batangas"];
export const metadata = buildSeoLandingMetadata(data);

export default function ManilaToBatangasPage() {
  return <SeoLandingPage data={data} />;
}
