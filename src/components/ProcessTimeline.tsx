import React from "react";
import { homeContent } from "@/data/home";

export function ProcessTimeline() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {homeContent.process.steps.map((step) => (
        <div
          key={step.number}
          className="rounded-2xl border border-brand-border bg-white p-6 space-y-3"
        >
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-dark text-brand-accent-light font-ui text-sm font-bold tabular-nums">
            {step.number}
          </span>
          <h3 className="font-ui text-base font-bold text-brand-ink">
            {step.title}
          </h3>
          <p className="text-sm text-brand-body leading-relaxed">
            {step.description}
          </p>
        </div>
      ))}
    </div>
  );
}
