import React from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { homeContent } from "@/data/home";

export function ComparisonMatrix() {
  return (
    <div className="overflow-hidden rounded-[24px] border border-brand-border bg-brand-canvas">
      <div className="hidden md:grid md:grid-cols-12 bg-brand-dark text-white px-6 py-4 font-ui text-xs font-semibold uppercase tracking-[0.16em]">
        <div className="col-span-4 text-slate-300">Standard</div>
        <div className="col-span-4 text-brand-accent-light">
          {siteConfig.name}
        </div>
        <div className="col-span-4 text-slate-400">Typical Alternative</div>
      </div>

      <div className="divide-y divide-brand-border">
        {homeContent.comparison.rows.map((row) => (
          <div
            key={row.feature}
            className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 px-5 sm:px-6 py-5 items-center"
          >
            <div className="md:col-span-4 font-ui text-sm font-bold text-brand-ink">
              {row.feature}
            </div>
            <div className="md:col-span-4 flex items-start gap-2.5 text-sm text-brand-ink">
              <CheckCircle2 className="w-4 h-4 text-brand-trust shrink-0 mt-0.5" />
              <span>{row.brand}</span>
            </div>
            <div className="md:col-span-4 flex items-start gap-2.5 text-sm text-brand-muted">
              <XCircle className="w-4 h-4 text-red-500/70 shrink-0 mt-0.5" />
              <span>{row.typical}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
