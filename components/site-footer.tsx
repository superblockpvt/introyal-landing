import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { IntroyalLogo } from "@/components/introyal-logo";
import { INTROYAL_CONTACT } from "@/lib/introyal-data";

export function SiteFooter() {
  return (
    <footer className="bg-[#0B1F3A] text-[#FFFFFF] border-t border-[#C9A227]/30">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <IntroyalLogo variant="on-navy" showSubtext />
            <p className="text-sm leading-relaxed text-[#FFFFFF]/80">
              {INTROYAL_CONTACT.oneLiner}
            </p>
            <p className="text-xs font-medium text-[#C9A227]">
              {INTROYAL_CONTACT.signature}
            </p>
          </div>

          <div>
            <h3 className="font-heading text-xs font-semibold uppercase tracking-widest text-[#C9A227] mb-4">
              Infrastructure
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FFFFFF]/80">
              <li>
                <Link href="/#business-categories" className="hover:text-[#FFFFFF] transition-colors">
                  Business Categories
                </Link>
              </li>
              <li>
                <Link href="/#trade-journeys" className="hover:text-[#FFFFFF] transition-colors">
                  Buyer &amp; Seller Journeys
                </Link>
              </li>
              <li>
                <Link href="/#trade-passport" className="hover:text-[#FFFFFF] transition-colors">
                  Trade Passport™
                </Link>
              </li>
              <li>
                <Link href="/#what-we-do" className="hover:text-[#FFFFFF] transition-colors">
                  Capabilities &amp; Services
                </Link>
              </li>
              <li>
                <Link href="/about#brand-family" className="hover:text-[#FFFFFF] transition-colors">
                  Brand Family
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-xs font-semibold uppercase tracking-widest text-[#C9A227] mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FFFFFF]/80">
              <li>
                <Link href="/" className="hover:text-[#FFFFFF] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#FFFFFF] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#FFFFFF] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-xs font-semibold uppercase tracking-widest text-[#C9A227] mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-[#FFFFFF]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#C9A227] shrink-0 mt-0.5" />
                <span>{INTROYAL_CONTACT.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#C9A227] shrink-0" />
                <a
                  href={`tel:${INTROYAL_CONTACT.phone.replace(/\s+/g, "")}`}
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  {INTROYAL_CONTACT.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#C9A227] shrink-0" />
                <a
                  href={`mailto:${INTROYAL_CONTACT.email}`}
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  {INTROYAL_CONTACT.email}
                </a>
              </li>
            </ul>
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
    </footer>
  );
}
