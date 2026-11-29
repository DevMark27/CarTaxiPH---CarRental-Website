import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRightIcon, CheckIcon } from "@/components/Icons";
import { VehicleCard } from "@/components/VehicleCard";
import { seoLandingPages, type SeoLandingData } from "@/lib/seo-pages";
import { site } from "@/lib/site";
import { vehicles, type Vehicle } from "@/lib/vehicles";

const BASE_URL = "https://www.cartaxiph.com";

export function buildSeoLandingMetadata(data: SeoLandingData): Metadata {
  const path = `/${data.slug}`;
  return {
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: {
      canonical: path,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      type: "website",
      locale: "en_PH",
      url: `${BASE_URL}${path}`,
      siteName: site.name,
      title: `${data.metaTitle} | ${site.name}`,
      description: data.metaDescription,
      images: [
        {
          url: "/images/scenes/Background.jpg",
          width: 1200,
          height: 630,
          alt: `${data.h1} — ${site.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${data.metaTitle} | ${site.name}`,
      description: data.metaDescription,
      images: ["/images/scenes/Background.jpg"],
    },
  };
}

export function SeoLandingPage({ data }: { data: SeoLandingData }) {
  const recommendedVehicles = data.recommendedSlugs
    .map((slug) => vehicles.find((v) => v.slug === slug))
    .filter((v): v is Vehicle => Boolean(v));

  const relatedPages = data.relatedSlugs.map((slug) => seoLandingPages[slug]);

  const bookHref = `/book?pickup=${encodeURIComponent(data.defaultPickup)}&dropoff=${encodeURIComponent(data.defaultDropoff)}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${BASE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: data.breadcrumbLabel,
            item: `${BASE_URL}/${data.slug}`,
          },
        ],
      },
      {
        "@type": "Service",
        name: data.h1,
        description: data.metaDescription,
        provider: {
          "@id": `${BASE_URL}/#organization`,
        },
        areaServed: {
          "@type": "Country",
          name: "Philippines",
        },
        url: `${BASE_URL}/${data.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Banner */}
      <section className="bg-[#151515] text-white">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs text-white/60">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-medium text-white">{data.breadcrumbLabel}</li>
            </ol>
          </nav>

          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/75">
            <span className="inline-block h-0.5 w-6 bg-brand" aria-hidden="true" />
            {data.eyebrow}
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {data.h1}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/75 sm:text-lg">
            {data.intro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href={bookHref}
              className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(227,24,36,0.55)] transition hover:bg-brand-dark"
            >
              Book This Route
              <ArrowRightIcon width={16} height={16} />
            </Link>
            <Link
              href="/#fleet"
              className="inline-flex items-center rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
            >
              Explore All Vehicles
            </Link>
          </div>
        </div>
      </section>

      {/* Key Route Highlights */}
      <section className="border-b border-line bg-mist/60">
        <div className="mx-auto grid max-w-6xl gap-4 px-5 py-8 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          {data.highlights.map((item) => (
            <div key={item.label} className="rounded-xl border border-line bg-white p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">{item.label}</p>
              <p className="mt-1 text-sm font-semibold text-ink">{item.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Location-Specific Service Details */}
      <article className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl space-y-12 px-5 sm:px-8">
          {data.sections.map((sec) => (
            <section key={sec.heading} className="max-w-3xl">
              <h2 className="text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
                {sec.heading}
              </h2>
              <div className="mt-4 space-y-4 text-base leading-7 text-muted">
                {sec.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {sec.bullets && (
                <ul className="mt-5 space-y-2.5 text-sm font-medium text-charcoal">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <CheckIcon width={17} height={17} className="mt-0.5 shrink-0 text-emerald-600" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </article>

      {/* Recommended Vehicles */}
      <section className="border-t border-line bg-mist/50 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Fleet Options</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
                Recommended Vehicles for {data.breadcrumbLabel}
              </h2>
            </div>
            <Link
              href="/search"
              className="text-sm font-semibold text-ink underline-offset-4 hover:underline"
            >
              Search available units →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {recommendedVehicles.map((v) => (
              <VehicleCard key={v.slug} vehicle={v} />
            ))}
          </div>
        </div>
      </section>

      {/* Route FAQs & Related Routes */}
      <section className="border-t border-line bg-white py-14 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold tracking-tight text-charcoal">
              Frequently Asked Questions
            </h2>
            <div className="mt-6 space-y-4">
              {data.faqs.map((faq) => (
                <div key={faq.q} className="rounded-xl border border-line bg-mist/30 p-5">
                  <h3 className="text-base font-semibold text-ink">{faq.q}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5">
            <h2 className="text-2xl font-bold tracking-tight text-charcoal">
              Explore Other Routes &amp; Services
            </h2>
            <p className="mt-2 text-sm text-muted">
              Looking for another destination or airport pickup? View our other dedicated routes:
            </p>
            <ul className="mt-5 space-y-2.5">
              {relatedPages.map((rel) => (
                <li key={rel.slug}>
                  <Link
                    href={`/${rel.slug}`}
                    className="flex items-center justify-between rounded-xl border border-line px-4 py-3 text-sm font-semibold text-charcoal transition hover:border-ink hover:bg-mist/50"
                  >
                    <span>{rel.breadcrumbLabel}</span>
                    <ArrowRightIcon width={15} height={15} className="text-muted" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-xl bg-[#151515] p-6 text-white">
              <p className="text-sm font-semibold">Ready to reserve your ride?</p>
              <p className="mt-1 text-xs leading-5 text-white/70">
                Submit your trip details online and receive confirmation from our team.
              </p>
              <Link
                href={bookHref}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-brand-dark"
              >
                Request Booking
                <ArrowRightIcon width={14} height={14} />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
