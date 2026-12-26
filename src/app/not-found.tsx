import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-24 px-4 text-center max-w-xl mx-auto space-y-5">
      <p className="font-ui text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent-muted">
        404 • Page Not Found
      </p>
      <h1 className="font-display text-4xl font-medium text-brand-ink">
        This page could not be found.
      </h1>
      <p className="text-sm text-brand-body">
        Return to the homepage to explore our services and book directly on
        WhatsApp.
      </p>
      <Link
        href="/"
        className="inline-flex items-center justify-center rounded-full bg-brand-dark text-brand-accent-light font-ui text-sm font-bold px-7 min-h-[48px]"
      >
        Back to Home
      </Link>
    </section>
  );
}
