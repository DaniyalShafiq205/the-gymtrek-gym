import React from "react";
import { siteConfig } from "@/config/site";

interface BrandLogoProps {
  variant?: "light" | "dark";
  layout?: "horizontal" | "icon";
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  layout = "horizontal",
  className = "",
}: BrandLogoProps) {
  const textColor = variant === "light" ? "text-white" : "text-brand-ink";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 100 100"
        fill="none"
        className="h-9 w-9 shrink-0"
        aria-hidden="true"
      >
        <rect width="100" height="100" rx="22" className="fill-brand-dark" />
        <path
          d="M22 68L42 32L56 54L66 40L78 68H22Z"
          className="stroke-brand-accent"
          strokeWidth="6.5"
          strokeLinejoin="round"
        />
        <rect
          x="34"
          y="74"
          width="32"
          height="5"
          rx="2.5"
          className="fill-brand-trust"
        />
      </svg>
      {layout === "horizontal" && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-ui text-sm sm:text-base font-bold tracking-tight ${textColor}`}
          >
            {siteConfig.name}
          </span>
          <span className="font-ui text-[10px] font-medium tracking-[0.14em] uppercase text-brand-accent-light mt-0.5">
            Malir Cantt • Karachi
          </span>
        </span>
      )}
    </span>
  );
}
