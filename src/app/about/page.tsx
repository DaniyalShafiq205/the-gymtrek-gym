import React from "react";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { homeContent } from "@/data/home";
import { SafeImage } from "@/components/SafeImage";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "About",
  description: "Our story, standards, and commitment to transparent service.",
};

export default function AboutPage() {
  const { about } = homeContent;

  return (
    <section className="py-16 sm:py-24 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="font-ui text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-accent-muted">
            {about.eyebrow}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-medium text-brand-ink leading-tight">
            {about.headlinePrefix}{" "}
            <span className="italic text-brand-accent-muted">
              {about.headlineAccent}
            </span>
          </h1>
          {about.paragraphs.map((p) => (
            <p
              key={p}
              className="text-sm sm:text-base text-brand-body leading-relaxed"
            >
              {p}
            </p>
          ))}
          <div className="pt-2">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brand-dark text-brand-accent-light font-ui text-sm font-bold px-7 min-h-[48px]"
            >
              <span>Book on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
        <div className="lg:col-span-6">
          <div className="relative aspect-[16/10] w-full rounded-[26px] overflow-hidden border border-brand-border bg-brand-surface">
            <SafeImage
              src={about.imagePath}
              alt={about.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 600px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
