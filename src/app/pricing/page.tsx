import React from "react";
import type { Metadata } from "next";
import { PricingTabs } from "@/components/PricingTabs";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Transparent fixed packages with 1-click WhatsApp booking.",
};

export default function PricingPage() {
  return (
    <section className="py-16 sm:py-24 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mb-12">
        <p className="font-ui text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-accent-muted">
          Rate Card
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-medium text-brand-ink mt-2">
          Transparent packages,{" "}
          <span className="italic text-brand-accent-muted">zero surprises.</span>
        </h1>
      </div>
      <PricingTabs />
    </section>
  );
}
