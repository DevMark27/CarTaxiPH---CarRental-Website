import { SeoLandingPage, buildSeoLandingMetadata } from "@/components/SeoLandingPage";
import { seoLandingPages } from "@/lib/seo-pages";

const data = seoLandingPages["manila-to-pampanga"];
export const metadata = buildSeoLandingMetadata(data);

export default function ManilaToPampangaPage() {
  return <SeoLandingPage data={data} />;
}
