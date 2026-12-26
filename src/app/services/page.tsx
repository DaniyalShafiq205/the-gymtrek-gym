import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { SafeImage } from "@/components/SafeImage";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore our full catalog of verified local services.",
};

export default function ServicesPage() {
  return (
    <section className="py-16 sm:py-24 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mb-12">
        <p className="font-ui text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-accent-muted">
          Service Catalog
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-medium text-brand-ink mt-2">
          Crafted care for every{" "}
          <span className="italic text-brand-accent-muted">need.</span>
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <article
            key={service.id}
            className="rounded-[24px] border border-brand-border bg-white overflow-hidden flex flex-col"
          >
            <div className="relative aspect-[16/10] w-full bg-brand-dark">
              <SafeImage
                src={service.imagePath}
                alt={service.headline}
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-display text-2xl font-medium text-brand-ink">
                    {service.title}
                  </h2>
                  <span className="font-ui text-sm font-bold text-brand-accent-muted tabular-nums">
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
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-brand-dark text-brand-accent-light font-ui text-xs sm:text-sm font-bold px-4 min-h-[44px]"
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center justify-center rounded-full border border-brand-border px-4 min-h-[44px] font-ui text-xs sm:text-sm font-semibold text-brand-ink"
                >
                  Details
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
