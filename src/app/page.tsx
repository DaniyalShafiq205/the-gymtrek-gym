import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  SlidersHorizontal,
  UserCheck,
  ShieldCheck,
  Sparkles,
  Receipt,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { homeFaqs } from "@/data/faqs";
import { homeContent, type TrustItem } from "@/data/home";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { SafeImage } from "@/components/SafeImage";
import { Reveal } from "@/components/Reveal";
import { PackageEstimator } from "@/components/PackageEstimator";
import { ServicesCarousel } from "@/components/ServicesCarousel";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { ComparisonMatrix } from "@/components/ComparisonMatrix";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { PricingTabs } from "@/components/PricingTabs";
import { FaqAccordion } from "@/components/FaqAccordion";

const iconMap: Record<TrustItem["icon"], React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  UserCheck,
  ShieldCheck,
  Sparkles,
  Receipt,
};

export default function HomePage() {
  const { hero, trustItems, estimator, beforeAfter, comparison, process } =
    homeContent;
  const heroWhatsappUrl = buildWhatsAppUrl();

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative bg-brand-dark text-white pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-28 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/4 h-[460px] w-[460px] rounded-full bg-brand-accent/10 blur-3xl"
        />

        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-brand-accent/35 bg-brand-accent/10 px-4 py-1.5 mb-7">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
                <span className="font-ui text-[11px] font-semibold tracking-[0.22em] uppercase text-brand-accent-light">
                  {hero.eyebrow}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-medium tracking-[-0.02em] leading-[1.08] text-white">
                {hero.headlinePrefix}{" "}
                <span className="italic text-brand-accent-light">
                  {hero.headlineAccent}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 mt-6 leading-relaxed max-w-xl">
                {hero.subtitle}
              </p>

              <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <a
                  href={heroWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-brand-accent hover:bg-brand-accent-light text-brand-dark font-ui text-sm sm:text-base font-bold px-8 min-h-[52px] shadow-lg transition-colors"
                >
                  <span>{hero.primaryCta}</span>
                  <ArrowUpRight strokeWidth={2} className="w-4 h-4" />
                </a>

                <a
                  href={hero.secondaryHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-accent/45 hover:border-brand-accent-light bg-white/[0.04] hover:bg-white/[0.08] text-brand-accent-light font-ui text-sm sm:text-base font-semibold px-6 min-h-[52px] transition-colors"
                >
                  <SlidersHorizontal strokeWidth={1.75} className="w-4 h-4" />
                  <span>{hero.secondaryCta}</span>
                </a>
              </div>

              <p className="font-ui text-xs sm:text-sm text-slate-400 mt-6">
                {hero.footnote}
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-[28px] p-2.5 border border-brand-accent/30 bg-white/[0.03] shadow-2xl">
                <div className="relative aspect-[16/10] w-full rounded-[20px] overflow-hidden bg-brand-dark-card">
                  <SafeImage
                    src={hero.imagePath}
                    alt={hero.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 620px"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-brand-dark/85 via-brand-dark/30 to-transparent pointer-events-none" />
                  <div className="absolute left-4 right-4 sm:left-5 sm:right-auto bottom-4 sm:bottom-5 inline-flex items-center gap-3 rounded-2xl bg-brand-dark/88 backdrop-blur-md border border-brand-accent/35 px-4 py-3 text-white shadow-xl">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-accent/20 text-brand-accent-light">
                      <CheckCircle2 strokeWidth={2} className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="font-ui text-xs sm:text-sm font-semibold text-white leading-tight">
                        {hero.badgeTitle}
                      </p>
                      <p className="text-[11px] text-brand-accent-light mt-0.5">
                        {hero.badgeSubtitle}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST STRIP */}
      <section className="bg-brand-surface border-b border-brand-border">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {trustItems.map((item) => {
              const Icon = iconMap[item.icon];
              return (
                <div
                  key={item.title}
                  className="flex items-center gap-3.5 rounded-2xl bg-white/90 border border-brand-border px-4 py-3.5 shadow-2xs"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-dark text-brand-accent-light">
                    <Icon strokeWidth={1.75} className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-ui text-sm font-bold text-brand-ink leading-snug">
                      {item.title}
                    </p>
                    <p className="text-xs text-brand-muted truncate">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE ESTIMATOR */}
      <section
        id="estimator"
        className="bg-brand-canvas py-20 lg:py-28 scroll-mt-[72px]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <p className="font-ui text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-accent-muted">
                {estimator.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-[-0.015em] leading-[1.14] text-brand-ink mt-2.5">
                {estimator.headlinePrefix}{" "}
                <span className="italic text-brand-accent-muted">
                  {estimator.headlineAccent}
                </span>
              </h2>
              <p className="text-sm sm:text-base text-brand-body mt-3.5 leading-relaxed">
                {estimator.subtitle}
              </p>
            </div>
            <PackageEstimator />
          </Reveal>
        </div>
      </section>

      {/* 4. SERVICES CAROUSEL */}
      <section className="bg-white py-20 lg:py-28 border-t border-brand-border">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <ServicesCarousel services={services} />
          </Reveal>
        </div>
      </section>

      {/* 5. BEFORE / AFTER PROOF */}
      {beforeAfter.enabled && (
        <section className="bg-brand-canvas py-20 lg:py-28 border-t border-brand-border">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <div className="lg:col-span-5 space-y-5">
                  <p className="font-ui text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-accent-muted">
                    {beforeAfter.eyebrow}
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-[-0.015em] leading-[1.15] text-brand-ink">
                    {beforeAfter.headlinePrefix}{" "}
                    <span className="italic text-brand-accent-muted">
                      {beforeAfter.headlineAccent}
                    </span>
                  </h2>
                  {beforeAfter.paragraphs.map((p) => (
                    <p
                      key={p}
                      className="text-sm sm:text-base text-brand-body leading-relaxed"
                    >
                      {p}
                    </p>
                  ))}
                  <div className="pt-2">
                    <Link
                      href={beforeAfter.ctaHref}
                      className="inline-flex items-center gap-2 rounded-full bg-brand-dark hover:bg-brand-dark-card text-brand-accent-light font-ui text-sm font-bold px-7 min-h-[48px] transition-colors"
                    >
                      <span>{beforeAfter.ctaLabel}</span>
                      <ArrowUpRight strokeWidth={2} className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-7">
                  <BeforeAfterSlider />
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* 6. COMPARISON MATRIX */}
      <section className="bg-white py-20 lg:py-28 border-t border-brand-border">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <p className="font-ui text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-accent-muted">
                {comparison.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-[-0.015em] leading-[1.15] text-brand-ink mt-2">
                {comparison.headlinePrefix}{" "}
                <span className="italic text-brand-accent-muted">
                  {comparison.headlineAccent}
                </span>
              </h2>
              <p className="text-sm sm:text-base text-brand-body mt-3.5 leading-relaxed">
                {comparison.subtitle}
              </p>
            </div>
            <ComparisonMatrix />
          </Reveal>
        </div>
      </section>

      {/* 7. 4-STEP PROCESS */}
      <section className="bg-brand-canvas py-20 lg:py-28 border-t border-brand-border">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <p className="font-ui text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-accent-muted">
                {process.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-[-0.015em] leading-[1.15] text-brand-ink mt-2">
                {process.headlinePrefix}{" "}
                <span className="italic text-brand-accent-muted">
                  {process.headlineAccent}
                </span>
              </h2>
            </div>
            <ProcessTimeline />
          </Reveal>
        </div>
      </section>

      {/* 8. PRICING TABS */}
      <section className="bg-white py-20 lg:py-28 border-t border-brand-border">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="font-ui text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-accent-muted">
                Transparent Rates
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-[-0.015em] leading-[1.15] text-brand-ink mt-2">
                Clear packages with{" "}
                <span className="italic text-brand-accent-muted">
                  zero guesswork.
                </span>
              </h2>
            </div>
            <PricingTabs />
          </Reveal>
        </div>
      </section>

      {/* 9. SERVICE AREAS & FAQ */}
      <section className="bg-brand-canvas py-20 lg:py-28 border-t border-brand-border">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <Reveal>
            <div className="rounded-[24px] bg-brand-surface border border-brand-border p-6 sm:p-8">
              <p className="font-ui text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-accent-muted">
                Service Coverage • {siteConfig.city}
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {siteConfig.serviceAreas.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white border border-brand-border px-3.5 py-1.5 font-ui text-xs font-semibold text-brand-ink"
                  >
                    <MapPin className="w-3.5 h-3.5 text-brand-accent-muted" />
                    <span>{area}</span>
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-10">
                <p className="font-ui text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-accent-muted">
                  Frequently Asked Questions
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium text-brand-ink mt-2">
                  Straight answers before you book.
                </h2>
              </div>
              <FaqAccordion items={homeFaqs} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10. CLOSING CTA BAND */}
      <section className="bg-brand-dark text-white py-20 border-t border-brand-accent/25">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium leading-tight">
            Ready to book with{" "}
            <span className="italic text-brand-accent-light">
              {siteConfig.name}?
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            Tap below to open WhatsApp with your questions ready—confirm your
            slot in under 30 seconds.
          </p>
          <a
            href={heroWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-accent hover:bg-brand-accent-light text-brand-dark font-ui text-sm sm:text-base font-bold px-8 min-h-[52px] transition-colors"
          >
            <span>Book on WhatsApp</span>
            <ArrowUpRight strokeWidth={2} className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
