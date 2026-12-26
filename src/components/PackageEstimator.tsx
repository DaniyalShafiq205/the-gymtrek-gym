"use client";

import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getActiveServices } from "@/data/services";
import { homeContent } from "@/data/home";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function PackageEstimator() {
  const activeServices = getActiveServices();
  const [serviceSlug, setServiceSlug] = useState(
    activeServices[0]?.slug ?? ""
  );
  const [sizeIndex, setSizeIndex] = useState(1);
  const [area, setArea] = useState<string>(siteConfig.serviceAreas[0] ?? "");

  const selectedService =
    activeServices.find((s) => s.slug === serviceSlug) ?? activeServices[0];
  const selectedSize =
    homeContent.estimator.sizes[sizeIndex] ?? homeContent.estimator.sizes[0];
  const matchedTier =
    selectedService?.pricingTiers[
      Math.min(sizeIndex, (selectedService?.pricingTiers.length ?? 1) - 1)
    ];

  const whatsappUrl = buildWhatsAppUrl(
    `${siteConfig.whatsappGreeting} ${siteConfig.name}, I used the package estimator on your website:\n\n- Service: ${selectedService?.title ?? "General Service"}\n- Scope / Size: ${selectedSize.label}\n- Estimated Package: ${matchedTier?.name ?? "Standard"} (${matchedTier?.price ?? "Quote"})\n- Area / Location: ${area}\n- Preferred day & time: `
  );

  return (
    <div className="rounded-[28px] bg-brand-dark text-white border border-brand-accent/30 p-6 sm:p-8 lg:p-10 shadow-2xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div>
            <label className="block font-ui text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent-light mb-3">
              1. Choose Service
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeServices.map((svc) => {
                const selected = svc.slug === selectedService?.slug;
                return (
                  <button
                    key={svc.slug}
                    type="button"
                    onClick={() => setServiceSlug(svc.slug)}
                    className={`text-left rounded-2xl border px-4 py-3.5 transition-all ${
                      selected
                        ? "border-brand-accent bg-brand-accent/15 text-white"
                        : "border-white/15 bg-white/[0.03] text-slate-300 hover:border-white/30"
                    }`}
                  >
                    <p className="font-ui text-sm font-bold">{svc.title}</p>
                    <p className="text-xs text-slate-400 mt-0.5 tabular-nums">
                      From {svc.startingPrice}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block font-ui text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent-light mb-3">
              2. Select Scope / Size
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {homeContent.estimator.sizes.map((size, idx) => {
                const selected = idx === sizeIndex;
                return (
                  <button
                    key={size.label}
                    type="button"
                    onClick={() => setSizeIndex(idx)}
                    className={`rounded-xl border px-3.5 py-3 text-left transition-all ${
                      selected
                        ? "border-brand-accent bg-brand-accent text-brand-dark font-bold"
                        : "border-white/15 bg-white/[0.03] text-slate-200 hover:border-white/30"
                    }`}
                  >
                    <p className="font-ui text-xs sm:text-sm font-semibold">
                      {size.label}
                    </p>
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-slate-400 mt-2">{selectedSize.note}</p>
          </div>

          <div>
            <label
              htmlFor="estimator-area"
              className="block font-ui text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent-light mb-2.5"
            >
              3. Your Neighborhood / Area
            </label>
            <select
              id="estimator-area"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className="w-full rounded-xl bg-brand-dark-card border border-white/15 px-4 min-h-[48px] text-sm text-white focus:outline-none focus:border-brand-accent"
            >
              {siteConfig.serviceAreas.map((a) => (
                <option key={a} value={a} className="bg-brand-dark text-white">
                  {a}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-brand-dark-card border border-brand-accent/25 p-6 space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-trust/15 border border-brand-trust/35 px-3 py-1 text-xs font-ui font-semibold text-brand-trust">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Recommended Package</span>
          </div>

          <div>
            <p className="font-ui text-sm text-slate-300">
              {selectedService?.title} • {matchedTier?.name}
            </p>
            <p className="font-display text-4xl font-semibold text-brand-accent-light tabular-nums mt-1">
              {matchedTier?.price ?? selectedService?.startingPrice}
            </p>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              {matchedTier?.description}
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-accent hover:bg-brand-accent-light text-brand-dark font-ui text-sm font-bold px-6 min-h-[50px] transition-colors"
          >
            <span>Book This Package on WhatsApp</span>
            <ArrowUpRight strokeWidth={2} className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
