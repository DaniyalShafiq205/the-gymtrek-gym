"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { getActiveServices } from "@/data/services";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function PricingTabs() {
  const activeServices = getActiveServices();
  const [activeSlug, setActiveSlug] = useState(activeServices[0]?.slug ?? "");

  const currentService =
    activeServices.find((s) => s.slug === activeSlug) ?? activeServices[0];
  const tiers = currentService?.pricingTiers ?? [];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Service pricing tabs"
          className="inline-flex flex-wrap rounded-full border border-brand-border bg-brand-surface/75 p-1.5 gap-1.5"
        >
          {activeServices.map((svc) => {
            const selected = svc.slug === currentService?.slug;
            return (
              <button
                key={svc.slug}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveSlug(svc.slug)}
                className={`min-h-[42px] px-5 rounded-full font-ui text-xs sm:text-sm font-semibold transition-all ${
                  selected
                    ? "bg-brand-dark text-brand-accent-light shadow-xs"
                    : "text-brand-body hover:text-brand-ink"
                }`}
              >
                {svc.title}
              </button>
            );
          })}
        </div>

        <Link
          href="/pricing"
          className="inline-flex items-center gap-1.5 font-ui text-xs sm:text-sm font-semibold text-brand-ink hover:text-brand-accent-muted transition-colors"
        >
          <span>Full Rate Card</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {tiers.map((tier) => (
          <div
            key={tier.name}
            className={`rounded-[24px] p-6 flex flex-col justify-between gap-6 border ${
              tier.popular
                ? "bg-brand-dark text-white border-brand-accent/50 shadow-xl"
                : "bg-white text-brand-ink border-brand-border"
            }`}
          >
            <div>
              {tier.subNote && (
                <span
                  className={`inline-block rounded-full px-3 py-1 font-ui text-[11px] font-semibold mb-4 ${
                    tier.popular
                      ? "bg-brand-accent/20 text-brand-accent-light border border-brand-accent/35"
                      : "bg-brand-surface text-brand-accent-muted"
                  }`}
                >
                  {tier.subNote}
                </span>
              )}
              <h3 className="font-ui text-lg font-bold">{tier.name}</h3>
              <p
                className={`text-xs mt-1 ${
                  tier.popular ? "text-slate-300" : "text-brand-muted"
                }`}
              >
                {tier.spec}
              </p>
              <p
                className={`font-display text-3xl font-semibold tabular-nums mt-4 ${
                  tier.popular ? "text-brand-accent-light" : "text-brand-ink"
                }`}
              >
                {tier.price}
              </p>
              <p
                className={`text-sm mt-3 leading-relaxed ${
                  tier.popular ? "text-slate-300" : "text-brand-body"
                }`}
              >
                {tier.description}
              </p>
            </div>

            <a
              href={buildWhatsAppUrl(tier.whatsAppPrefill)}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 rounded-full font-ui text-sm font-bold px-5 min-h-[48px] transition-colors ${
                tier.popular
                  ? "bg-brand-accent hover:bg-brand-accent-light text-brand-dark"
                  : "bg-brand-dark hover:bg-brand-dark-card text-brand-accent-light"
              }`}
            >
              <span>Book on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
