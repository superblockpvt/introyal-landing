"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Globe, Mail, MapPin, Phone } from "lucide-react";
import { IntroyalLogo } from "@/components/introyal-logo";
import { INTROYAL_CONTACT } from "@/lib/introyal-data";

interface SiteFooterProps {
  onOpenInquiry?: (presetTopic?: string) => void;
}

export function SiteFooter({ onOpenInquiry }: SiteFooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact-us" className="relative bg-[#0B1F3A] text-[#FFFFFF] border-t border-[#C9A227]/30">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 items-start">
          {/* Col 1: Brand Emblem & Tagline */}
          <div className="lg:col-span-4 space-y-4">
            <IntroyalLogo variant="on-navy" showSubtext />
            <p className="text-sm leading-relaxed text-[#FFFFFF]/80 max-w-xs">
              {INTROYAL_CONTACT.oneLiner}
            </p>
            <p className="text-xs font-medium text-[#C9A227]">
              {INTROYAL_CONTACT.signature}
            </p>
          </div>

          {/* Col 2: Company Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-widest text-[#C9A227] mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FFFFFF]/85">
              <li>
                <Link href="/about" className="hover:text-[#C9A227] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#contact-us" className="hover:text-[#C9A227] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-[#C9A227] transition-colors">
                  Business Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Platform & Legal */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-widest text-[#C9A227] mb-4">
              Infrastructure
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FFFFFF]/85">
              <li>
                <Link href="/#trade-passport" className="hover:text-[#C9A227] transition-colors">
                  Trade Passport™
                </Link>
              </li>
              <li>
                <Link href="/#verticals" className="hover:text-[#C9A227] transition-colors">
                  Growth Verticals
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#C9A227] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Action CTA */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-widest text-[#C9A227]">
              Contact
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FFFFFF]/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#C9A227] shrink-0 mt-0.5" />
                <span>{INTROYAL_CONTACT.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#C9A227] shrink-0" />
                <a
                  href={`tel:${INTROYAL_CONTACT.phone.replace(/\s+/g, "")}`}
                  className="hover:text-[#C9A227] transition-colors"
                >
                  {INTROYAL_CONTACT.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#C9A227] shrink-0" />
                <a
                  href={`mailto:${INTROYAL_CONTACT.email}`}
                  className="hover:text-[#C9A227] transition-colors"
                >
                  {INTROYAL_CONTACT.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 text-[#C9A227] shrink-0" />
                <span>
                  {INTROYAL_CONTACT.website} · {INTROYAL_CONTACT.handle}
                </span>
              </li>
            </ul>

            {onOpenInquiry ? (
              <button
                type="button"
                onClick={() => onOpenInquiry("Trade Readiness Registration")}
                className="inline-flex items-center justify-center rounded-md bg-[#C9A227] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0B1F3A] hover:bg-[#FFFFFF] transition-colors cursor-pointer"
              >
                Register Now
              </button>
            ) : (
              <Link
                href="/#get-ready"
                className="inline-flex items-center justify-center rounded-md bg-[#C9A227] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0B1F3A] hover:bg-[#FFFFFF] transition-colors"
              >
                Register Now
              </Link>
            )}
          </div>
        </div>

        <div className="mt-12 border-t border-[#FFFFFF]/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFFFFF]/70">
          <p>
            © {new Date().getFullYear()} {INTROYAL_CONTACT.company}. All rights reserved.
          </p>
          <p>
            Strictly B2B Trade Infrastructure · A Trade Passport does not guarantee orders or business.
          </p>
        </div>
      </div>

      {/* Floating Scroll-to-Top Button (matches Udaan layout) */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="fixed bottom-5 right-5 z-30 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0B1F3A]/15 bg-[#FFFFFF] text-[#0B1F3A] shadow-lg hover:bg-[#F7F3E9] transition-colors cursor-pointer"
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </footer>
  );
}
