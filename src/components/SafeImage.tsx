"use client";

import React, { useState } from "react";
import Image, { type ImageProps } from "next/image";
import { ImageIcon } from "lucide-react";

interface SafeImageProps extends Omit<ImageProps, "onError"> {
  fallbackLabel?: string;
}

export function SafeImage({
  alt,
  fallbackLabel,
  className = "",
  ...props
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-brand-canvas to-brand-surface p-6 text-center">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white border border-brand-border text-brand-ink shadow-xs mb-2.5">
          <ImageIcon strokeWidth={1.75} className="w-5 h-5 text-brand-accent" />
        </span>
        <p className="font-ui text-sm font-semibold text-brand-ink max-w-xs">
          {fallbackLabel || alt}
        </p>
      </div>
    );
  }

  return (
    <Image
      alt={alt}
      className={className}
      onError={() => setHasError(true)}
      {...props}
    />
  );
}
