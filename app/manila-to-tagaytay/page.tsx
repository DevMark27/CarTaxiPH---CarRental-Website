import { SeoLandingPage, buildSeoLandingMetadata } from "@/components/SeoLandingPage";
import { seoLandingPages } from "@/lib/seo-pages";

const data = seoLandingPages["manila-to-tagaytay"];
export const metadata = buildSeoLandingMetadata(data);

export default function ManilaToTagaytayPage() {
  return <SeoLandingPage data={data} />;
}
