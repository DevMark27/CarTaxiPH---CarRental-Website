"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRightIcon, CalendarIcon, CarIcon, ShieldIcon } from "@/components/Icons";
import { site } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

const steps = [
  {
    num: "01",
    icon: CarIcon,
    title: "Choose Your Vehicle",
    description: "Browse our fleet and select the unit that fits your group and luggage.",
    tip: "Compare sedans, 7-seater MPVs, SUVs, and 15-seater vans by passenger capacity, transmission, and cabin comfort.",
    ctaLabel: "Explore Vehicles",
    ctaHref: "/#fleet",
    external: false,
  },
  {
    num: "02",
    icon: CalendarIcon,
    title: "Complete Your Reservation",
    description: "Share your pick-up schedule and route in our quick 3-step guided wizard.",
    tip: "Every rental includes a professional driver. Submit your booking with zero upfront payment required.",
    ctaLabel: "Start Reservation",
    ctaHref: "/book",
    external: false,
  },
  {
    num: "03",
    icon: ShieldIcon,
    title: "Confirm & Hit the Road",
    description: "Our team verifies your booking, assigns your driver, and sends your quote.",
    tip: "Pricing is based on your trip distance and declared directly by the owner via WhatsApp before dispatch.",
    ctaLabel: "Chat on WhatsApp",
    ctaHref: site.whatsappHref,
    external: true,
  },
];

export function HowItWorksSection() {
  const [selectedStep, setSelectedStep] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setSelectedStep((prev) => (prev + 1) % steps.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const currentTip = steps[selectedStep] ?? steps[0];
  const trackPercent = selectedStep === 0 ? 0 : selectedStep === 1 ? 50 : 100;

  return (
    <section
      id="how-it-works"
      className="scroll-mt-16 overflow-x-hidden bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              <span className="inline-block h-0.5 w-6 bg-brand" />
              How It Works
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
              Your Journey Starts Here
            </h2>
            <p className="mt-3 text-base text-muted">
              Three simple steps from picking your vehicle to riding with a professional driver.
            </p>
          </div>

          {/* Interactive Step Pills */}
          <div className="hidden items-center gap-1.5 rounded-full border border-line bg-mist/60 p-1 md:inline-flex" role="tablist" aria-label="How it works steps">
            {steps.map((s, i) => {
              const active = selectedStep === i;
              return (
                <button
                  key={s.num}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedStep(i)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    active ? "bg-brand text-white shadow-xs" : "text-muted hover:text-ink"
                  }`}
                >
                  Step {s.num}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Desktop Interactive Route Track & Cards */}
        <div className="relative mt-12 hidden md:block">
          {/* Interactive Progress Track with Gliding Car */}
          <div className="relative mx-auto mb-10 h-10 w-[calc(100%-8rem)]">
            <div className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-line" />
            <motion.div
              initial={false}
              animate={{ scaleX: trackPercent / 100 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease }}
              style={{ originX: 0 }}
              className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-brand"
            />

            {/* Step Waypoint Dots */}
            {[0, 50, 100].map((pos, idx) => (
              <button
                key={pos}
                type="button"
                onClick={() => setSelectedStep(idx)}
                aria-label={`Jump to step ${idx + 1}`}
                style={{ left: `${pos}%` }}
                className={`absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-colors ${
                  idx <= selectedStep ? "border-brand bg-brand" : "border-line bg-white hover:border-charcoal"
                }`}
              />
            ))}

            {/* Animated Car Marker */}
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{ left: `${trackPercent}%` }}
              transition={{ type: "spring", stiffness: 180, damping: 22 }}
              className="absolute top-1/2 z-10 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-ink text-white shadow-md"
            >
              {!prefersReducedMotion && (
                <motion.span
                  animate={{ scale: [1, 1.45, 1], opacity: [0.45, 0, 0.45] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="pointer-events-none absolute inset-0 rounded-full border border-brand"
                />
              )}
              <CarIcon width={18} height={18} />
            </motion.div>
          </div>

          <ol className="grid grid-cols-3 gap-6">
            {steps.map((s, i) => {
              const active = selectedStep === i;
              const Icon = s.icon;
              return (
                <motion.li
                  key={s.num}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease }}
                >
                  <motion.button
                    type="button"
                    onClick={() => setSelectedStep(i)}
                    aria-pressed={active}
                    whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                    className={`relative flex h-full w-full flex-col rounded-2xl border p-7 text-left transition-colors duration-200 ${
                      active
                        ? "border-charcoal bg-mist/60 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.16)]"
                        : "border-line bg-white shadow-xs hover:border-charcoal/35"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-xl text-white transition-colors ${
                          active ? "bg-brand" : "bg-charcoal"
                        }`}
                      >
                        <Icon width={20} height={20} />
                      </span>
                      <span className={`font-mono text-xs font-bold ${active ? "text-ink" : "text-muted"}`}>
                        {s.num}
                      </span>
                    </div>
                    <h3 className="mt-6 text-xl font-semibold text-charcoal">{s.title}</h3>
                    <p className="mt-2.5 text-sm leading-6 text-muted">{s.description}</p>
                  </motion.button>
                </motion.li>
              );
            })}
          </ol>

          {/* Interactive Step Spotlight Banner */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTip.num}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease }}
              className="mt-6 flex min-h-[60px] flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-mist/60 px-6 py-4 text-sm text-charcoal"
            >
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-brand px-3 py-0.5 text-xs font-bold text-white">
                  Step {currentTip.num}
                </span>
                <p className="text-muted">{currentTip.tip}</p>
              </div>
              {currentTip.external ? (
                <a
                  href={currentTip.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink underline-offset-4 hover:text-brand hover:underline"
                >
                  {currentTip.ctaLabel}
                  <ArrowRightIcon width={14} height={14} />
                </a>
              ) : (
                <Link
                  href={currentTip.ctaHref}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink underline-offset-4 hover:text-brand hover:underline"
                >
                  {currentTip.ctaLabel}
                  <ArrowRightIcon width={14} height={14} />
                </Link>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile Interactive Vertical Timeline (Fixed-Height = Zero Layout Shift) */}
        <div className="mt-10 md:hidden">
          <div className="relative pl-10">
            <div className="absolute bottom-6 left-4 top-6 w-0.5 rounded-full bg-charcoal/15" />
            <motion.div
              initial={false}
              animate={{ scaleY: (selectedStep + 1) / steps.length }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease }}
              className="absolute bottom-6 left-4 top-6 w-0.5 origin-top rounded-full bg-brand"
            />
            {/* Gliding Car Marker on Mobile Timeline */}
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{ top: selectedStep === 0 ? "14%" : selectedStep === 1 ? "50%" : "84%" }}
              transition={{ type: "spring", stiffness: 180, damping: 22 }}
              className="absolute left-4 z-10 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-ink text-white shadow-md"
            >
              {!prefersReducedMotion && (
                <motion.span
                  animate={{ scale: [1, 1.5, 1], opacity: [0.45, 0, 0.45] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="pointer-events-none absolute inset-0 rounded-full border border-brand"
                />
              )}
              <CarIcon width={14} height={14} />
            </motion.div>

            <ol className="space-y-4">
              {steps.map((s, i) => {
                const active = selectedStep === i;
                const Icon = s.icon;
                return (
                  <motion.li
                    key={s.num}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: i * 0.08, ease }}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedStep(i)}
                      aria-pressed={active}
                      className={`relative w-full rounded-2xl border p-5 text-left transition-all duration-300 ${
                        active
                          ? "border-brand/60 bg-mist/60 shadow-[0_14px_34px_-18px_rgba(215,25,32,0.35)]"
                          : "border-line bg-white shadow-xs"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`inline-flex h-9 w-9 items-center justify-center rounded-xl text-white transition-colors duration-300 ${
                            active ? "bg-brand" : "bg-charcoal"
                          }`}
                        >
                          <Icon width={17} height={17} />
                        </span>
                        <span className={`font-mono text-xs font-bold uppercase tracking-wider transition-colors ${active ? "text-brand" : "text-muted"}`}>
                          Step {s.num}
                        </span>
                      </div>
                      <h3 className="mt-3 text-lg font-semibold text-charcoal">{s.title}</h3>
                      <p className="mt-1.5 text-sm leading-6 text-muted">{s.description}</p>
                    </button>
                  </motion.li>
                );
              })}
            </ol>
          </div>

          {/* Fixed-Height Mobile Spotlight Tip (Never Shifts Page Below) */}
          <div className="mt-5 h-[126px] overflow-hidden rounded-2xl border border-line bg-mist/60 p-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTip.num}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease }}
                className="flex h-full flex-col justify-between gap-2 text-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-brand px-2.5 py-0.5 text-[11px] font-bold text-white">
                      Step {currentTip.num}
                    </span>
                    {currentTip.external ? (
                      <a
                        href={currentTip.ctaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-ink underline-offset-4 hover:text-brand hover:underline"
                      >
                        {currentTip.ctaLabel}
                        <ArrowRightIcon width={12} height={12} />
                      </a>
                    ) : (
                      <Link
                        href={currentTip.ctaHref}
                        className="inline-flex items-center gap-1 font-semibold text-ink underline-offset-4 hover:text-brand hover:underline"
                      >
                        {currentTip.ctaLabel}
                        <ArrowRightIcon width={12} height={12} />
                      </Link>
                    )}
                  </div>
                  <p className="mt-2 line-clamp-3 leading-5 text-muted">{currentTip.tip}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
