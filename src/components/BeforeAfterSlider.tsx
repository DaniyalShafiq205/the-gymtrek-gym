"use client";

import React, { useState, useRef, useCallback } from "react";
import { MoveHorizontal, ShieldCheck } from "lucide-react";
import { SafeImage } from "@/components/SafeImage";
import { homeContent } from "@/data/home";

export function BeforeAfterSlider() {
  const [sliderPos, setSliderPos] = useState<number>(52);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const clamped = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPos(Math.max(4, Math.min(96, (clamped / rect.width) * 100)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      setIsDragging(false);
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setSliderPos((p) => Math.max(4, p - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setSliderPos((p) => Math.min(96, p + 5));
    }
  };

  const { beforeImage, afterImage, beforeLabel, afterLabel } =
    homeContent.beforeAfter;

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label="Before and after service comparison slider"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(sliderPos)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      className="relative aspect-[16/10] w-full rounded-[26px] overflow-hidden border border-brand-accent/35 shadow-xl select-none cursor-ew-resize touch-none bg-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
    >
      <SafeImage
        src={afterImage}
        alt={afterLabel}
        fill
        sizes="(max-width: 1024px) 100vw, 760px"
        className="object-cover pointer-events-none"
        draggable={false}
      />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
      >
        <SafeImage
          src={beforeImage}
          alt={beforeLabel}
          fill
          sizes="(max-width: 1024px) 100vw, 760px"
          className="object-cover pointer-events-none"
          draggable={false}
        />
      </div>

      <div className="absolute top-4 left-4 pointer-events-none">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-dark/85 backdrop-blur-md text-brand-accent-light font-ui text-xs font-semibold px-3.5 py-1.5 border border-brand-accent/35">
          <span className="h-2 w-2 rounded-full bg-brand-accent" />
          <span>{beforeLabel}</span>
        </span>
      </div>

      <div className="absolute top-4 right-4 pointer-events-none">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-dark/85 backdrop-blur-md text-white font-ui text-xs font-semibold px-3.5 py-1.5 border border-brand-trust/50">
          <ShieldCheck strokeWidth={2} className="w-3.5 h-3.5 text-brand-trust" />
          <span>{afterLabel}</span>
        </span>
      </div>

      <div
        className="absolute top-0 bottom-0 w-0.5 bg-brand-accent-light pointer-events-none"
        style={{ left: `${sliderPos}%` }}
      >
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-brand-dark text-brand-accent-light border-2 border-brand-accent shadow-xl flex items-center justify-center">
          <MoveHorizontal strokeWidth={2} className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
}
