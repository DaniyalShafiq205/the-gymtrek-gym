import React from "react";
import type { Metadata } from "next";
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle } from "lucide-react";
import {
  siteConfig,
  getDisplayEmail,
  getEmailHref,
  getDisplayWhatsApp,
} from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book directly on WhatsApp or reach our team.",
};

export default function ContactPage() {
  return (
    <section className="py-16 sm:py-24 max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <div className="max-w-2xl">
        <p className="font-ui text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-accent-muted">
          Direct Concierge
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-medium text-brand-ink mt-2">
          Book in 30 seconds on{" "}
          <span className="italic text-brand-accent-muted">WhatsApp.</span>
        </h1>
        <p className="text-sm sm:text-base text-brand-body mt-4">
          {siteConfig.hours.note}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-[24px] bg-brand-dark text-white p-7 space-y-5 border border-brand-accent/35">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-accent/20 text-brand-accent-light">
            <MessageCircle className="w-5 h-5" />
          </span>
          <div>
            <h2 className="font-ui text-lg font-bold">WhatsApp Booking</h2>
            <p className="text-sm text-slate-300 mt-1">
              {getDisplayWhatsApp()}
            </p>
          </div>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brand-accent hover:bg-brand-accent-light text-brand-dark font-ui text-sm font-bold px-6 min-h-[48px]"
          >
            <span>Open WhatsApp Chat</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="rounded-[24px] bg-white border border-brand-border p-7 space-y-5">
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-brand-accent-muted shrink-0 mt-0.5" />
            <div>
              <h2 className="font-ui text-sm font-bold text-brand-ink">
                Service Hours
              </h2>
              <p className="text-sm text-brand-body">
                {siteConfig.hours.days} • {siteConfig.hours.time}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Mail className="w-5 h-5 text-brand-accent-muted shrink-0 mt-0.5" />
            <div>
              <h2 className="font-ui text-sm font-bold text-brand-ink">
                Email
              </h2>
              <a
                href={getEmailHref()}
                className="text-sm text-brand-body hover:text-brand-ink"
              >
                {getDisplayEmail()}
              </a>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-brand-accent-muted shrink-0 mt-0.5" />
            <div>
              <h2 className="font-ui text-sm font-bold text-brand-ink">
                Coverage
              </h2>
              <p className="text-sm text-brand-body">
                {siteConfig.serviceAreas.join(", ")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
