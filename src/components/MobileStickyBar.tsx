import React from "react";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function MobileStickyBar() {
  const whatsappHref = buildWhatsAppUrl();

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-brand-dark/95 backdrop-blur-md border-t border-brand-accent/30 px-4 py-2.5 shadow-[0_-8px_24px_rgba(0,0,0,0.35)]">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="font-ui text-[11px] font-medium text-brand-accent-light truncate">
            {siteConfig.mobileBarLabel}
          </p>
          <p className="font-ui text-sm font-bold text-white tabular-nums">
            {siteConfig.startingRateLabel}
          </p>
        </div>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-brand-accent hover:bg-brand-accent-light text-brand-dark font-ui text-xs font-bold px-4 min-h-[44px] shrink-0"
        >
          <span>Book on WhatsApp</span>
          <ArrowUpRight strokeWidth={2} className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
