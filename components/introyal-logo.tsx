import React from "react";
import Image from "next/image";

interface IntroyalLogoProps {
  variant?: "on-navy" | "on-light";
  showSubtext?: boolean;
  compact?: boolean;
  className?: string;
}

/**
 * Official INTROYAL emblem & wordmark following the 2026 Brand Book:
 * - Official metallic gold globe emblem (/introyal-emblem.png)
 * - White wordmark on Navy (#0B1F3A); Navy wordmark on White (#FFFFFF) or Cream (#F7F3E9)
 * - Minimum screen width >= 120px and clear space >= height of "I"
 */
export function IntroyalLogo({
  variant = "on-light",
  showSubtext = false,
  compact = false,
  className = "",
}: IntroyalLogoProps) {
  const isOnNavy = variant === "on-navy";
  const wordmarkColor = isOnNavy ? "text-[#FFFFFF]" : "text-[#0B1F3A]";
  const subtextColor = isOnNavy ? "text-[#C9A227]" : "text-[#0B1F3A]/80";
  const size = compact ? 40 : 48;

  return (
    <span
      className={`inline-flex items-center gap-3 min-w-[140px] py-1.5 px-1 select-none ${className}`}
    >
      <Image
        src="/introyal-emblem.png"
        alt=""
        width={size}
        height={size}
        priority
        className={`${compact ? "h-10 w-10" : "h-12 w-12"} shrink-0 rounded-full object-contain`}
        aria-hidden="true"
      />

      <span className="flex flex-col leading-none">
        <span
          className={`font-heading font-bold tracking-[0.22em] ${
            compact ? "text-[16px]" : "text-[18px]"
          } ${wordmarkColor}`}
        >
          INTROYAL
        </span>
        {showSubtext && (
          <span
            className={`font-heading text-[9px] font-semibold tracking-[0.28em] mt-1.5 ${subtextColor}`}
          >
            PRIVATE LIMITED
          </span>
        )}
      </span>
    </span>
  );
}
