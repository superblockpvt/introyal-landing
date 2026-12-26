"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { IntroyalLogo } from "@/components/introyal-logo";

interface SiteHeaderProps {
  onOpenInquiry?: (presetTopic?: string) => void;
}

export function SiteHeader({ onOpenInquiry }: SiteHeaderProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/#business-categories", label: "Categories" },
    { href: "/#trade-journeys", label: "Journeys" },
    { href: "/#trade-passport", label: "Trade Passport" },
    { href: "/about", label: "About Us" },
    { href: "/terms", label: "Terms" },
  ];

  const ctaClassName =
    "inline-flex items-center justify-center rounded-lg border border-[#0B1F3A] px-4 py-2 font-sans text-sm font-medium text-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-[#FFFFFF] transition-colors duration-200 cursor-pointer shrink-0";

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#0B1F3A]/10 bg-[#FFFFFF]">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="INTROYAL Home" className="inline-flex items-center shrink-0">
          <IntroyalLogo variant="on-light" compact />
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-8 font-sans"
        >
          <ul className="flex items-center gap-5 xl:gap-7">
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : !item.href.includes("#") && pathname === item.href;
              return (
                <li key={item.href} className="flex items-center">
                  <Link
                    href={item.href}
                    className={`relative inline-flex items-center py-1.5 font-sans text-[14px] font-medium leading-none text-[#0B1F3A] transition-colors duration-200 hover:text-[#C9A227] whitespace-nowrap ${
                      isActive
                        ? "after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[2px] after:bg-[#C9A227] after:rounded-full"
                        : ""
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-5 xl:gap-6 shrink-0">
            <Link
              href="/login"
              className={`relative inline-flex items-center py-1.5 font-sans text-[14px] font-medium leading-none text-[#0B1F3A] transition-colors duration-200 hover:text-[#C9A227] whitespace-nowrap ${
                pathname === "/login"
                  ? "after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[2px] after:bg-[#C9A227] after:rounded-full"
                  : ""
              }`}
            >
              Login
            </Link>

            {onOpenInquiry ? (
              <button
                type="button"
                onClick={() => onOpenInquiry("Trade Readiness Assessment")}
                className={ctaClassName}
              >
                Get Trade Ready
              </button>
            ) : (
              <Link href="/#get-ready" className={ctaClassName}>
                Get Trade Ready
              </Link>
            )}
          </div>
        </nav>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="inline-flex lg:hidden items-center justify-center rounded-lg border border-[#0B1F3A]/20 p-2 text-[#0B1F3A] hover:bg-[#F7F3E9] transition-colors duration-200 cursor-pointer"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#0B1F3A]/10 bg-[#FFFFFF] px-4 py-4 space-y-1.5 font-sans">
          {[...navItems, { href: "/login", label: "Login" }].map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : !item.href.includes("#") && pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block rounded-lg px-3 py-2.5 text-[14px] font-medium text-[#0B1F3A] transition-colors duration-200 hover:bg-[#F7F3E9] hover:text-[#C9A227] ${
                  isActive ? "border-l-2 border-l-[#C9A227] bg-[#F7F3E9]/60" : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-2">
            {onOpenInquiry ? (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenInquiry("Trade Readiness Assessment");
                }}
                className="w-full rounded-lg bg-[#0B1F3A] px-4 py-2.5 text-[14px] font-medium text-[#FFFFFF] hover:bg-[#0B1F3A]/90 transition-colors duration-200 cursor-pointer"
              >
                Get Trade Ready
              </button>
            ) : (
              <Link
                href="/#get-ready"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full rounded-lg bg-[#0B1F3A] px-4 py-2.5 text-center text-[14px] font-medium text-[#FFFFFF] hover:bg-[#0B1F3A]/90 transition-colors duration-200"
              >
                Get Trade Ready
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
