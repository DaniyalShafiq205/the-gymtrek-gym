"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/#estimator", label: "Estimator" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <header className="sticky top-0 z-50 h-[68px] bg-brand-dark/95 backdrop-blur-md border-b border-brand-accent/20">
      <div className="max-w-[1280px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <Link href="/" aria-label="Home">
          <BrandLogo variant="light" />
        </Link>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Main">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-ui text-sm font-medium text-slate-200 hover:text-brand-accent-light transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brand-accent hover:bg-brand-accent-light text-brand-dark font-ui text-sm font-bold px-5 min-h-[44px] transition-colors"
          >
            <span>Book on WhatsApp</span>
            <ArrowUpRight strokeWidth={2} className="w-4 h-4" />
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center h-11 w-11 rounded-xl border border-brand-accent/30 text-white"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-brand-dark border-b border-brand-accent/25 px-4 pb-6 pt-3 space-y-2 shadow-2xl">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-xl px-4 py-3 font-ui text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-brand-accent-light"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-accent text-brand-dark font-ui text-sm font-bold px-5 min-h-[48px]"
          >
            <span>Book on WhatsApp</span>
            <ArrowUpRight strokeWidth={2} className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
}
