import React from "react";
import type { Metadata } from "next";
import { siteConfig, getDisplayEmail } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${siteConfig.legalName}.`,
};

export default function PrivacyPage() {
  return (
    <article className="py-16 sm:py-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      <h1 className="font-display text-4xl font-medium text-brand-ink">
        Privacy Policy
      </h1>
      <p className="text-sm text-brand-body leading-relaxed">
        {siteConfig.legalName} respects your privacy. Information shared via
        WhatsApp or email (such as your name, location, and service details) is
        used strictly to schedule, deliver, and follow up on your requested
        services.
      </p>
      <p className="text-sm text-brand-body leading-relaxed">
        We never sell or rent your contact details to third parties. To request
        deletion of your booking records, contact us at {getDisplayEmail()}.
      </p>
    </article>
  );
}
