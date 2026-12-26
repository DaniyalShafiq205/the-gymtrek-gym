import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Service terms for ${siteConfig.legalName}.`,
};

export default function TermsPage() {
  return (
    <article className="py-16 sm:py-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      <h1 className="font-display text-4xl font-medium text-brand-ink">
        Terms of Service
      </h1>
      <p className="text-sm text-brand-body leading-relaxed">
        All appointments with {siteConfig.legalName} are confirmed in advance
        via WhatsApp with clear scope and pricing. Please ensure safe site
        access at your scheduled slot.
      </p>
      <p className="text-sm text-brand-body leading-relaxed">
        If you need to reschedule, notify us ahead of your appointment window on
        WhatsApp and we will gladly arrange an alternative slot.
      </p>
    </article>
  );
}
