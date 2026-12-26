import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2, XCircle } from "lucide-react";
import { services, getServiceBySlug } from "@/data/services";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { SafeImage } from "@/components/SafeImage";
import { FaqAccordion } from "@/components/FaqAccordion";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <div>
      <section className="bg-brand-dark text-white py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block rounded-full border border-brand-accent/35 bg-brand-accent/10 px-3.5 py-1 font-ui text-xs font-semibold text-brand-accent-light">
              {service.badge} • {service.duration}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-medium leading-tight">
              {service.headline}
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              {service.usp}
            </p>
            <a
              href={buildWhatsAppUrl(service.whatsAppPrefill)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brand-accent hover:bg-brand-accent-light text-brand-dark font-ui text-sm font-bold px-7 min-h-[50px]"
            >
              <span>{service.ctaLabel}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full rounded-[24px] overflow-hidden border border-brand-accent/30 bg-brand-dark-card">
              <SafeImage
                src={service.imagePath}
                alt={service.headline}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {service.pricingTiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-[24px] p-6 flex flex-col justify-between gap-6 border ${
                tier.popular
                  ? "bg-brand-dark text-white border-brand-accent/50"
                  : "bg-white text-brand-ink border-brand-border"
              }`}
            >
              <div>
                <h2 className="font-ui text-lg font-bold">{tier.name}</h2>
                <p className="text-xs opacity-75 mt-1">{tier.spec}</p>
                <p className="font-display text-3xl font-semibold tabular-nums mt-4 text-brand-accent">
                  {tier.price}
                </p>
                <p className="text-sm opacity-85 mt-3 leading-relaxed">
                  {tier.description}
                </p>
              </div>
              <a
                href={buildWhatsAppUrl(tier.whatsAppPrefill)}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 rounded-full font-ui text-sm font-bold px-5 min-h-[46px] ${
                  tier.popular
                    ? "bg-brand-accent text-brand-dark"
                    : "bg-brand-dark text-brand-accent-light"
                }`}
              >
                <span>Book on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-[24px] bg-white border border-brand-border p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-2xl font-medium text-brand-ink">
              What&apos;s Included
            </h2>
            <ul className="space-y-3">
              {service.whatIsIncluded.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-brand-body"
                >
                  <CheckCircle2 className="w-4 h-4 text-brand-trust shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[24px] bg-white border border-brand-border p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-2xl font-medium text-brand-ink">
              What We Never Do
            </h2>
            <ul className="space-y-3">
              {service.whatWeNeverDo.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-brand-body"
                >
                  <XCircle className="w-4 h-4 text-red-600/75 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {service.faqs.length > 0 && (
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-3xl font-medium text-brand-ink text-center mb-8">
              Service Questions
            </h2>
            <FaqAccordion items={service.faqs} />
          </div>
        )}
      </section>
    </div>
  );
}
