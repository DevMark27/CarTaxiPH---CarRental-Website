import { SeoLandingPage, buildSeoLandingMetadata } from "@/components/SeoLandingPage";
import { seoLandingPages } from "@/lib/seo-pages";

const data = seoLandingPages["naia-to-pampanga"];

export const metadata = buildSeoLandingMetadata(data);

export default function NaiaToPampangaPage() {
  return <SeoLandingPage data={data} />;
}
