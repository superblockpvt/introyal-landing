"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUp, Globe, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { INTROYAL_CONTACT } from "@/lib/introyal-data";

interface SiteFooterProps {
  onOpenInquiry?: (presetTopic?: string) => void;
}

export function SiteFooter({ onOpenInquiry }: SiteFooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact-us" className="relative bg-[#0B1F3A] text-[#FFFFFF]">
      <div className="mx-auto max-w-[984px] px-4 py-14 sm:px-6 lg:px-0">
        {/* 5-Column Udaan Footer Structure */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 items-start">
          {/* Col 1: Circular Official Emblem (~96x96 matching Udaan 103x103 badge) */}
          <div className="lg:col-span-2 flex flex-col items-start gap-2">
            <Link href="/" aria-label="INTROYAL Home" className="inline-block">
              <Image
                src="/introyal-emblem.png"
                alt="INTROYAL Private Limited"
                width={96}
                height={96}
                className="h-24 w-24 rounded-full object-contain border border-[#C9A227]/40"
              />
            </Link>
          </div>

          {/* Col 2: Company Links */}
          <div className="lg:col-span-2">
            <ul className="space-y-5 text-[15px] font-medium text-[#FFFFFF]/85">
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

          {/* Col 3: Governance & Platform */}
          <div className="lg:col-span-2">
            <ul className="space-y-5 text-[15px] font-medium text-[#FFFFFF]/85">
              <li>
                <Link href="/#trade-passport" className="hover:text-[#C9A227] transition-colors">
                  Trade Passport™
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#C9A227] transition-colors">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link
                  href="/terms#privacy-confidentiality"
                  className="hover:text-[#C9A227] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact Details & Action Button */}
          <div className="lg:col-span-4 space-y-4">
            <ul className="space-y-3 text-sm text-[#FFFFFF]/85">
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
            </ul>

            {onOpenInquiry ? (
              <button
                type="button"
                onClick={() => onOpenInquiry("Register with INTROYAL")}
                className="inline-flex h-[40px] items-center justify-center rounded-md bg-[#C9A227] px-5 text-sm font-semibold text-[#0B1F3A] hover:bg-[#FFFFFF] transition-colors cursor-pointer"
              >
                Register Now
              </button>
            ) : (
              <Link
                href="/#get-ready"
                className="inline-flex h-[40px] items-center justify-center rounded-md bg-[#C9A227] px-5 text-sm font-semibold text-[#0B1F3A] hover:bg-[#FFFFFF] transition-colors"
              >
                Register Now
              </Link>
            )}
          </div>

          {/* Col 5: 2x3 Circular 32x32 Social / Contact Badges matching Udaan */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-3 gap-3 w-fit">
              <a
                href={`mailto:${INTROYAL_CONTACT.email}`}
                aria-label="Email INTROYAL"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF] text-[#0B1F3A] hover:bg-[#C9A227] transition-colors"
              >
                <Mail className="h-4 w-4" />
              </a>
              <Link
                href="/about"
                aria-label="INTROYAL LinkedIn Profile"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF] text-[#0B1F3A] hover:bg-[#C9A227] transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                aria-label="INTROYAL Media"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF] text-[#0B1F3A] hover:bg-[#C9A227] transition-colors"
              >
                <Youtube className="h-4 w-4" />
              </Link>
              <a
                href={`tel:${INTROYAL_CONTACT.phone.replace(/\s+/g, "")}`}
                aria-label="Call INTROYAL"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF] text-[#0B1F3A] hover:bg-[#C9A227] transition-colors"
              >
                <Phone className="h-4 w-4" />
              </a>
              <Link
                href="/"
                aria-label="INTROYAL Website"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF] text-[#0B1F3A] hover:bg-[#C9A227] transition-colors"
              >
                <Globe className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                aria-label="INTROYAL Social"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF] text-[#0B1F3A] hover:bg-[#C9A227] transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </Link>
            </div>
            <p className="text-[11px] text-[#FFFFFF]/70 mt-3">{INTROYAL_CONTACT.handle}</p>
          </div>
        </div>
      </div>

      {/* Floating 42x42 Scroll-to-Top Button matching Udaan */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="fixed bottom-6 right-6 z-30 inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[#0B1F3A]/15 bg-[#FFFFFF] text-[#0B1F3A] shadow-lg hover:bg-[#F7F3E9] transition-colors cursor-pointer"
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </footer>
  );
}
