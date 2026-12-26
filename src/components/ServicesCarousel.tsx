"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { ServiceItem } from "@/data/services";
import { SafeImage } from "@/components/SafeImage";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function ServicesCarousel({ services }: { services: ServiceItem[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollBy = (direction: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 360, behavior: "smooth" });
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="font-ui text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-accent-muted">
            Our Services
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-[-0.015em] leading-[1.15] text-brand-ink mt-2">
            Tailored care for every{" "}
            <span className="italic text-brand-accent-muted">requirement.</span>
          </h2>
        </div>

        <div className="hidden sm:flex items-center gap-2">
          <button
            type="button"
            aria-label="Scroll services left"
            onClick={() => scrollBy(-1)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-border bg-white text-brand-ink hover:border-brand-accent transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label="Scroll services right"
            onClick={() => scrollBy(1)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-border bg-white text-brand-ink hover:border-brand-accent transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2"
      >
        {services.map((service) => (
          <article
            key={service.id}
            className="snap-start shrink-0 w-[86%] sm:w-[360px] lg:w-[390px] rounded-[24px] border border-brand-border bg-brand-canvas overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div className="relative aspect-[16/10] w-full bg-brand-dark">
              <SafeImage
                src={service.imagePath}
                alt={service.headline}
                fill
                sizes="(max-width: 640px) 86vw, 390px"
                className="object-cover"
              />
              <span className="absolute top-3.5 left-3.5 rounded-full bg-brand-dark/85 backdrop-blur-md border border-brand-accent/35 px-3 py-1 font-ui text-[11px] font-semibold text-brand-accent-light">
                {service.badge}
              </span>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl font-medium text-brand-ink">
                    {service.title}
                  </h3>
                  <span className="font-ui text-sm font-bold text-brand-accent-muted tabular-nums shrink-0">
                    From {service.startingPrice}
                  </span>
                </div>
                <p className="text-sm text-brand-body mt-2.5 leading-relaxed">
                  {service.shortDescription}
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={buildWhatsAppUrl(service.whatsAppPrefill)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-brand-dark hover:bg-brand-dark-card text-brand-accent-light font-ui text-xs sm:text-sm font-bold px-4 min-h-[44px] transition-colors"
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center justify-center rounded-full border border-brand-border bg-white hover:border-brand-accent text-brand-ink font-ui text-xs sm:text-sm font-semibold px-4 min-h-[44px] transition-colors"
                >
                  Details
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
