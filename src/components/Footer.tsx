import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, Clock, MapPin } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import {
  siteConfig,
  getDisplayEmail,
  getEmailHref,
  getDisplayWhatsApp,
  getSocialUrl,
} from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark text-slate-300 border-t border-brand-accent/20 pb-24 md:pb-12 pt-16">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div className="space-y-4">
            <BrandLogo variant="light" />
            <p className="text-sm text-slate-400 leading-relaxed">
              {siteConfig.description}
            </p>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-ui text-sm font-semibold text-brand-accent-light hover:underline"
            >
              <span>{getDisplayWhatsApp()}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div>
            <h3 className="font-ui text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent-light mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { href: "/services", label: "Services" },
                { href: "/pricing", label: "Pricing & Packages" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-ui text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent-light mb-4">
              Service Areas
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              {siteConfig.serviceAreas.slice(0, 6).map((area) => (
                <li key={area} className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-brand-accent shrink-0" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 text-sm">
            <h3 className="font-ui text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent-light mb-4">
              Hours &amp; Contact
            </h3>
            <p className="flex items-start gap-2 text-slate-300">
              <Clock className="w-4 h-4 text-brand-accent shrink-0 mt-0.5" />
              <span>
                {siteConfig.hours.days}
                <br />
                {siteConfig.hours.time}
              </span>
            </p>
            <a
              href={getEmailHref()}
              className="flex items-center gap-2 text-slate-300 hover:text-white"
            >
              <Mail className="w-4 h-4 text-brand-accent shrink-0" />
              <span>{getDisplayEmail()}</span>
            </a>
            <div className="flex items-center gap-4 pt-2 font-ui text-xs font-semibold">
              <a
                href={getSocialUrl("instagram")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-brand-accent-light"
              >
                Instagram
              </a>
              <a
                href={getSocialUrl("facebook")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-brand-accent-light"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {year} {siteConfig.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="hover:text-slate-300">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-slate-300">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
