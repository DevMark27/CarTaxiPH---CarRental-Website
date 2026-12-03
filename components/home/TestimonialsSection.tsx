"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRightIcon } from "@/components/Icons";
import type { GoogleReviewItem } from "@/lib/reviews";
import { SAMPLE_REVIEWS } from "@/lib/sample-reviews";

const ease = [0.22, 1, 0.36, 1] as const;
const spotlightSample = SAMPLE_REVIEWS[0];
const gridSamples = SAMPLE_REVIEWS.slice(1, 4);

function StarRow({ rating, size = 15 }: { rating: number; size?: number }) {
  const safeRating = Math.max(1, Math.min(5, Math.round(rating)));
  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`${safeRating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={star <= safeRating ? "#F59E0B" : "none"}
          stroke={star <= safeRating ? "#F59E0B" : "#D4D4D4"}
          strokeWidth="1.75"
          aria-hidden="true"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [reviewsData, setReviewsData] = useState<{
    configured: boolean;
    rating: number | null;
    totalRatings: number | null;
    reviews: GoogleReviewItem[];
  } | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/reviews")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.configured && Array.isArray(data.reviews) && data.reviews.length > 0) {
          setReviewsData(data);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const hasLiveReviews = Boolean(reviewsData?.configured && reviewsData.reviews.length > 0);

  return (
    <section id="reviews" className="scroll-mt-16 bg-[#FFFFFF]">
      {/* Dark Header Band with Flowing CartaxiPH SVG Wave */}
      <div className="relative overflow-hidden bg-[#171717] pb-20 pt-16 text-[#FFFFFF] sm:pb-24 sm:pt-20">
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease }}
            className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          >
            <div className="max-w-2xl">
              <p className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[#D71920]">
                <span className="inline-block h-0.5 w-8 bg-[#D71920]" aria-hidden="true" />
                Customer Stories &amp; Feedback
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#FFFFFF] sm:text-4xl">
                Experiences That Keep Us Moving
              </h2>
              {hasLiveReviews && reviewsData?.rating ? (
                <p className="mt-3 text-base text-[#FFFFFF]/80">
                  Rated <strong className="text-[#FFFFFF]">{reviewsData.rating.toFixed(1)} / 5</strong> on Google Reviews
                  {reviewsData.totalRatings ? ` (${reviewsData.totalRatings} reviews)` : ""}.
                </p>
              ) : (
                <p className="mt-3 text-base leading-7 text-[#FFFFFF]/75">
                  Explore sample trip stories from families, airport travelers, and business commuters across Metro Manila and Luzon.
                </p>
              )}
            </div>

            <Link
              href="/reviews"
              className="inline-flex items-center gap-2 self-start rounded-full bg-[#D71920] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] shadow-sm transition-all hover:bg-[#b5141a] hover:shadow-md lg:self-auto"
            >
              View All Reviews
              <ArrowRightIcon width={14} height={14} />
            </Link>
          </motion.div>
        </div>

        {/* Flowing Automotive SVG Wave Transition into White Cards */}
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
            className="hidden h-14 w-full sm:block sm:h-16 md:h-20"
          >
            <path d="M0 40C240 82 460 88 720 52C960 20 1180 8 1440 28V100H0V40Z" fill="#D71920" opacity="0.9" />
            <path d="M0 46C240 86 460 92 720 58C960 26 1180 14 1440 34V100H0V46Z" fill="#FFFFFF" />
          </svg>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-20 pt-8 sm:px-8 sm:pb-24 sm:pt-10">

        {hasLiveReviews && reviewsData ? (
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {reviewsData.reviews.slice(0, 6).map((rev, i) => (
              <motion.figure
                key={`${rev.authorName}-${i}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.06, ease }}
                className="flex flex-col justify-between rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-7 transition-all hover:border-[#171717]/30 hover:shadow-[0_20px_48px_-24px_rgba(23,23,23,0.18)]"
              >
                <div>
                  <StarRow rating={rev.rating} />
                  <blockquote className="mt-4 text-sm leading-6 text-[#525252]">
                    &ldquo;{rev.text}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="mt-5 border-t border-[#F0F0F0] pt-4">
                  <p className="text-sm font-semibold text-[#171717]">{rev.authorName}</p>
                  <p className="text-xs text-[#737373]">{rev.relativeTimeDescription}</p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        ) : (
          <div className="mt-10 space-y-6">
            {/* Dark Featured Spotlight Card */}
            {spotlightSample && (
              <motion.article
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease }}
                className="overflow-hidden rounded-2xl border border-[#171717] bg-[#171717] text-[#FFFFFF] shadow-[0_24px_60px_-28px_rgba(23,23,23,0.45)]"
              >
                <div className="h-1 w-full bg-[#D71920]" aria-hidden="true" />
                <div className="grid gap-6 p-7 sm:p-9 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-4 lg:border-r lg:border-[#FFFFFF]/15 lg:pr-8">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#D71920] text-sm font-bold tracking-wider text-[#FFFFFF]">
                        {spotlightSample.initials}
                      </span>
                      <div>
                        <p className="text-base font-semibold text-[#FFFFFF]">
                          {spotlightSample.customerName}
                        </p>
                        <p className="text-xs text-[#FFFFFF]/70">{spotlightSample.location}</p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#FFFFFF]/10 px-3 py-1 text-[11px] font-semibold text-[#FFFFFF]">
                        {spotlightSample.category}
                      </span>
                      <span className="rounded-full border border-[#D71920] bg-[#D71920]/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#FFFFFF]">
                        Sample Review
                      </span>
                    </div>

                    <div className="mt-4 flex items-center gap-3">
                      <StarRow rating={spotlightSample.rating} size={16} />
                      <span className="text-xs text-[#FFFFFF]/65">{spotlightSample.date}</span>
                    </div>
                  </div>

                  <div className="lg:col-span-8">
                    <h3 className="text-xl font-bold leading-snug text-[#FFFFFF] sm:text-2xl">
                      &ldquo;{spotlightSample.title}&rdquo;
                    </h3>
                    <p className="mt-2.5 text-sm leading-7 text-[#FFFFFF]/80 sm:text-base">
                      {spotlightSample.comment}
                    </p>
                  </div>
                </div>
              </motion.article>
            )}

            {/* 3-Column Sample Reviews Grid */}
            <div className="grid gap-6 md:grid-cols-3">
              {gridSamples.map((rev, i) => (
                <motion.article
                  key={rev.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: i * 0.08, ease }}
                  className="group flex flex-col justify-between rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-7 transition-all duration-300 hover:border-[#171717]/30 hover:shadow-[0_20px_48px_-24px_rgba(23,23,23,0.18)]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#171717] text-xs font-bold tracking-wider text-[#FFFFFF] ring-2 ring-[#D71920]/20">
                          {rev.initials}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-[#171717]">{rev.customerName}</p>
                          <p className="text-xs text-[#737373]">{rev.location}</p>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full border border-[#D71920]/25 bg-[#D71920]/5 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#D71920]">
                        Sample Review
                      </span>
                    </div>

                    <div className="mt-4">
                      <StarRow rating={rev.rating} />
                    </div>
                    <h3 className="mt-2.5 text-base font-semibold text-[#171717] transition-colors group-hover:text-[#D71920]">
                      {rev.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#525252]">{rev.comment}</p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#F0F0F0] pt-4 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#171717]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#D71920]" aria-hidden="true" />
                      {rev.category}
                    </span>
                    <span className="text-[#737373]">{rev.date}</span>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Footer Strip */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E5E5E5] bg-[#FAFAFA] px-6 py-4 text-xs text-[#525252]">
          <span>
            {hasLiveReviews
              ? "Verified customer feedback powered by Google Reviews."
              : "Stories above are labeled Sample Reviews while we prepare verified customer submissions."}
          </span>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/reviews" className="font-semibold text-[#D71920] underline underline-offset-4 hover:text-[#171717]">
              View all {SAMPLE_REVIEWS.length} sample reviews →
            </Link>
            <Link href="/book" className="font-semibold text-[#171717] underline underline-offset-4 hover:text-[#D71920]">
              Book a ride →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
