"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRightIcon } from "@/components/Icons";
import {
  REVIEW_CATEGORIES,
  SAMPLE_REVIEW_HIGHLIGHTS,
  type CustomerReview,
  type ReviewCategory,
} from "@/lib/sample-reviews";

const EASE = [0.22, 1, 0.36, 1] as const;
const INITIAL_VISIBLE_COUNT = 6;
const LOAD_MORE_STEP = 6;

const FILTER_OPTIONS: ReadonlyArray<"All Reviews" | ReviewCategory> = [
  "All Reviews",
  ...REVIEW_CATEGORIES,
];

function StarRating({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={star <= rating ? "#F59E0B" : "none"}
          stroke={star <= rating ? "#F59E0B" : "#D4D4D4"}
          strokeWidth="1.75"
          aria-hidden="true"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

function ReviewCard({
  review,
  index,
  prefersReducedMotion,
}: {
  review: CustomerReview;
  index: number;
  prefersReducedMotion: boolean | null;
}) {
  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2), ease: EASE }}
      className="group flex flex-col justify-between rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#171717]/30 hover:shadow-[0_16px_40px_-20px_rgba(23,23,23,0.18)]"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#171717] text-xs font-bold tracking-wider text-[#FFFFFF] ring-2 ring-[#D71920]/20">
              {review.initials}
            </div>
            <div>
              <p className="text-sm font-semibold text-[#171717]">{review.customerName}</p>
              <p className="text-xs text-[#737373]">{review.location}</p>
            </div>
          </div>

          {review.isSample && (
            <span className="shrink-0 rounded-full border border-[#D71920]/25 bg-[#D71920]/5 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#D71920]">
              Sample Review
            </span>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between gap-2">
          <StarRating rating={review.rating} />
          <span className="text-xs text-[#737373]">{review.date}</span>
        </div>

        <h3 className="mt-3 text-base font-semibold leading-snug text-[#171717] group-hover:text-[#D71920] transition-colors">
          {review.title}
        </h3>

        <p className="mt-2.5 text-sm leading-6 text-[#525252]">{review.comment}</p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[#F0F0F0] pt-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#171717]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#D71920]" aria-hidden="true" />
          {review.category}
        </span>
      </div>
    </motion.article>
  );
}

export function ReviewsPageClient({ reviews }: { reviews: CustomerReview[] }) {
  const prefersReducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<"All Reviews" | ReviewCategory>("All Reviews");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);

  const featuredReview = useMemo(
    () => reviews.find((r) => r.featured) ?? reviews[0],
    [reviews],
  );

  const gridReviews = useMemo(() => {
    const base = reviews.filter((r) => r.id !== featuredReview?.id);
    if (activeFilter === "All Reviews") return base;
    return reviews.filter((r) => r.category === activeFilter);
  }, [reviews, featuredReview, activeFilter]);

  const visibleReviews = gridReviews.slice(0, visibleCount);
  const hasMore = visibleCount < gridReviews.length;

  const distribution = useMemo(() => {
    const total = reviews.length || 1;
    return [5, 4, 3, 2, 1].map((stars) => {
      const count = reviews.filter((r) => r.rating === stars).length;
      const percent = Math.round((count / total) * 100);
      return { stars, count, percent };
    });
  }, [reviews]);

  function handleSelectFilter(filter: "All Reviews" | ReviewCategory) {
    setActiveFilter(filter);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  }

  return (
    <div className="bg-[#FFFFFF] text-[#171717]">
      {/* A. Dark Automotive Hero Section */}
      <section className="relative overflow-hidden bg-[#171717] text-[#FFFFFF]">
        <div className="absolute inset-0">
          <Image
            src="/images/scenes/hero.jpg"
            alt="CartaxiPH private car rental fleet on the road"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#171717] via-[#171717]/85 to-[#171717]/65" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-transparent to-[#171717]/50" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 pb-24 pt-20 sm:px-8 sm:pb-28 sm:pt-24 lg:pb-32 lg:pt-28">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2.5">
              <span className="h-0.5 w-8 bg-[#D71920]" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FFFFFF]/80">
                Customer Reviews &amp; Feedback
              </p>
            </div>

            <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#FFFFFF] sm:text-5xl lg:text-[3.25rem]">
              Every Journey Has a Story.
            </h1>

            <p className="mt-4 max-w-xl text-base leading-7 text-[#FFFFFF]/80 sm:text-lg">
              From quick city transfers to memorable family getaways, discover what makes every journey
              with CartaxiPH worth remembering.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#reviews-list"
                className="inline-flex items-center gap-2 rounded-full bg-[#D71920] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#b5141a]"
              >
                Explore Sample Stories
                <ArrowRightIcon width={15} height={15} />
              </a>
              <span className="rounded-full border border-[#FFFFFF]/20 bg-[#FFFFFF]/5 px-4 py-2.5 text-xs font-medium text-[#FFFFFF]/80">
                Sample Preview · Customer Feedback Showcase
              </span>
            </div>
          </motion.div>
        </div>

        {/* Flowing Automotive SVG Wave Transition into White Section */}
        <div className="pointer-events-none absolute -bottom-px left-0 z-10 w-full" aria-hidden="true">
          <svg
            viewBox="0 0 600 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            className="block h-10 w-full sm:hidden"
          >
            <path d="M0 24C160 50 340 46 600 16V60H0V24Z" fill="#D71920" opacity="0.9" />
            <path d="M0 30C160 54 340 50 600 22V60H0V30Z" fill="#FFFFFF" />
          </svg>
          <svg
            viewBox="0 0 1440 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            className="hidden h-14 w-full sm:block sm:h-16 md:h-20 lg:h-24"
          >
            <path d="M0 40C240 82 460 88 720 52C960 20 1180 8 1440 28V100H0V40Z" fill="#D71920" opacity="0.9" />
            <path d="M0 46C240 86 460 92 720 58C960 26 1180 14 1440 34V100H0V46Z" fill="#FFFFFF" />
          </svg>
        </div>
      </section>

      {/* B. Review Overview */}
      <section className="border-b border-[#E5E5E5] bg-[#FFFFFF] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D71920]">
                Feedback Overview
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#171717] sm:text-3xl">
                Built Around Real-World Travel Needs
              </h2>
            </div>
            <p className="text-xs font-medium text-[#737373]">
              Note: Ratings and stories below are labeled <strong className="text-[#171717]">Sample Review</strong> placeholders until verified customer submissions launch.
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            {/* Overall Rating & Count Placeholder Card */}
            <div className="rounded-2xl border border-[#E5E5E5] bg-[#FAFAFA] p-6 sm:p-7 lg:col-span-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#737373]">
                    Overall Rating (Placeholder)
                  </p>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-4xl font-bold tracking-tight text-[#171717]">—</span>
                    <span className="text-sm font-medium text-[#737373]">/ 5.0</span>
                  </div>
                  <div className="mt-2">
                    <StarRating rating={5} size={18} />
                  </div>
                </div>
                <div className="rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] px-4 py-3 text-right">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#737373]">
                    Review Count
                  </p>
                  <p className="mt-1 text-lg font-bold text-[#171717]">{reviews.length} Samples</p>
                  <p className="text-[11px] text-[#737373]">Verified count coming soon</p>
                </div>
              </div>

              {/* Sample Star Distribution */}
              <div className="mt-6 space-y-2.5 border-t border-[#E5E5E5] pt-5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#737373]">
                  Sample Rating Distribution
                </p>
                {distribution.map((row) => (
                  <div key={row.stars} className="flex items-center gap-3 text-xs">
                    <span className="w-12 shrink-0 font-medium text-[#171717]">{row.stars} stars</span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#E5E5E5]">
                      <div
                        className="h-full rounded-full bg-[#D71920] transition-all duration-500"
                        style={{ width: `${row.percent}%` }}
                      />
                    </div>
                    <span className="w-8 shrink-0 text-right tabular-nums text-[#737373]">
                      {row.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Review Highlights */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {SAMPLE_REVIEW_HIGHLIGHTS.map((highlight) => (
                <div
                  key={highlight.title}
                  className="rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-5 transition-colors hover:border-[#171717]/30"
                >
                  <div className="h-1 w-8 rounded-full bg-[#D71920]" aria-hidden="true" />
                  <h3 className="mt-3.5 text-base font-semibold text-[#171717]">
                    {highlight.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-[#525252]">{highlight.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* C. Featured Review Section */}
      {featuredReview && (
        <section className="border-b border-[#E5E5E5] bg-[#FAFAFA] py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-6 flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#D71920]" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#171717]">
                Featured Journey Story
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#171717] bg-[#171717] text-[#FFFFFF] shadow-[0_24px_60px_-28px_rgba(23,23,23,0.45)]">
              <div className="h-1.5 w-full bg-[#D71920]" aria-hidden="true" />
              <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-4 lg:border-r lg:border-[#FFFFFF]/15 lg:pr-8">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#D71920] text-base font-bold tracking-wider text-[#FFFFFF]">
                      {featuredReview.initials}
                    </div>
                    <div>
                      <p className="text-base font-semibold text-[#FFFFFF]">
                        {featuredReview.customerName}
                      </p>
                      <p className="text-sm text-[#FFFFFF]/70">{featuredReview.location}</p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#FFFFFF]/10 px-3 py-1 text-xs font-semibold text-[#FFFFFF]">
                      {featuredReview.category}
                    </span>
                    {featuredReview.isSample && (
                      <span className="rounded-full border border-[#D71920] bg-[#D71920]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#FFFFFF]">
                        Sample Review
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-center gap-3">
                    <StarRating rating={featuredReview.rating} size={18} />
                    <span className="text-xs text-[#FFFFFF]/65">{featuredReview.date}</span>
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <h3 className="text-xl font-bold leading-snug text-[#FFFFFF] sm:text-2xl">
                    &ldquo;{featuredReview.title}&rdquo;
                  </h3>
                  <p className="mt-3 text-base leading-7 text-[#FFFFFF]/80">
                    {featuredReview.comment}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* D & E. Review Filters + Customer Reviews Grid */}
      <section id="reviews-list" className="scroll-mt-20 bg-[#FFFFFF] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D71920]">
                Sample Customer Stories
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#171717] sm:text-3xl">
                Feedback Across Every Type of Trip
              </h2>
            </div>
            <p className="text-sm text-[#737373]">
              Showing {visibleReviews.length} of {gridReviews.length} sample{" "}
              {gridReviews.length === 1 ? "review" : "reviews"}
            </p>
          </div>

          {/* Filter Pills */}
          <div className="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="Filter reviews by travel category">
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectFilter(option)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    isActive
                      ? "bg-[#D71920] text-[#FFFFFF] shadow-sm"
                      : "border border-[#E5E5E5] bg-[#FFFFFF] text-[#171717] hover:border-[#171717]"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {/* Reviews Grid */}
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleReviews.map((review, index) => (
              <ReviewCard
                key={review.id}
                review={review}
                index={index}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </div>

          {/* Load More */}
          {hasMore && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + LOAD_MORE_STEP)}
                className="inline-flex items-center gap-2 rounded-full border border-[#171717] bg-[#FFFFFF] px-7 py-3 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#171717] hover:text-[#FFFFFF]"
              >
                Load More Reviews
              </button>
            </div>
          )}
        </div>
      </section>

      {/* F. Call-to-Action Section */}
      <section className="relative overflow-hidden bg-[#171717] pb-16 pt-24 text-[#FFFFFF] sm:pb-20 sm:pt-28">
        {/* Top SVG Wave Transition from White Reviews Grid */}
        <div className="pointer-events-none absolute -top-px left-0 z-10 w-full" aria-hidden="true">
          <svg
            viewBox="0 0 600 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            className="block h-10 w-full sm:hidden"
          >
            <path d="M0 0H600V36C360 8 180 12 0 42V0Z" fill="#D71920" opacity="0.9" />
            <path d="M0 0H600V30C360 4 180 8 0 36V0Z" fill="#FFFFFF" />
          </svg>
          <svg
            viewBox="0 0 1440 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            className="hidden h-14 w-full sm:block sm:h-16 md:h-20"
          >
            <path d="M0 0H1440V58C1180 16 960 12 720 46C460 82 240 86 0 42V0Z" fill="#D71920" opacity="0.9" />
            <path d="M0 0H1440V52C1180 10 960 6 720 40C460 76 240 80 0 36V0Z" fill="#FFFFFF" />
          </svg>
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
          <div className="mx-auto h-1 w-12 rounded-full bg-[#D71920]" aria-hidden="true" />
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#FFFFFF] sm:text-4xl">
            Your Next Journey Could Be Our Next Story.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-[#FFFFFF]/75">
            Planning your next trip? Let CartaxiPH make getting there more convenient.
          </p>
          <div className="mt-8">
            <Link
              href="/book"
              className="inline-flex items-center gap-2 rounded-full bg-[#D71920] px-8 py-3.5 text-sm font-semibold text-[#FFFFFF] transition-all hover:bg-[#b5141a] active:scale-[0.99]"
            >
              Book Your Ride
              <ArrowRightIcon width={16} height={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
