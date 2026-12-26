import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Globe, Mail, MapPin, Phone } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import {
  BRAND_FAMILY,
  INTROYAL_CONTACT,
  OUR_PRINCIPLES,
} from "@/lib/introyal-data";

export const metadata: Metadata = {
  title: "About INTROYAL Private Limited | Company Profile & Brand Identity",
  description:
    "Company profile, Vision, Mission, Philosophy, Brand Family, Operating Principles, and Corporate Identity of INTROYAL Private Limited.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#0B1F3A]">
      <SiteHeader />

      <main className="flex-1">
        {/* 1. Company Profile Hero */}
        <section className="bg-[#0B1F3A] text-[#FFFFFF] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#C9A227]">
                Company Profile · INTROYAL Private Limited
              </p>
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.15]">
                Who We Are
              </h1>
              <p className="text-base sm:text-lg text-[#FFFFFF]/85 leading-relaxed">
                INTROYAL Private Limited is a global trade technology company from Kerala, India, building AI-powered trade intelligence and trusted business connections.
              </p>
              <div className="flex flex-wrap items-center gap-5 pt-2">
                <Link
                  href="/#trade-passport"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#FFFFFF] px-6 py-3 text-sm font-semibold text-[#0B1F3A] hover:bg-[#F7F3E9] transition-colors"
                >
                  Explore Trade Passport™
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/terms"
                  className="text-sm font-medium text-[#FFFFFF]/85 hover:text-[#C9A227] transition-colors"
                >
                  Terms &amp; Conditions →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Vision, Mission & Philosophy (Brand Book Section 04) */}
        <section className="bg-[#F7F3E9] py-16 sm:py-20 border-b border-[#0B1F3A]/10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0B1F3A]/75">
                Purpose &amp; Direction
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-2">
                Vision, Mission and Philosophy
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-xl border border-[#0B1F3A]/10 border-l-4 border-l-[#C9A227] bg-[#FFFFFF] p-7 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#0B1F3A]/70">
                  Vision
                </p>
                <h3 className="font-heading text-lg font-bold text-[#0B1F3A] leading-snug">
                  To become the World&apos;s Trade Intelligence Infrastructure.
                </h3>
              </div>

              <div className="rounded-xl border border-[#0B1F3A]/10 border-l-4 border-l-[#C9A227] bg-[#FFFFFF] p-7 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#0B1F3A]/70">
                  Mission
                </p>
                <h3 className="font-heading text-lg font-bold text-[#0B1F3A] leading-snug">
                  To make global trade simpler, more trusted and more accessible for businesses of every size.
                </h3>
              </div>

              <div className="rounded-xl border border-[#0B1F3A]/10 border-l-4 border-l-[#0B1F3A] bg-[#FFFFFF] p-7 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#0B1F3A]/70">
                  Philosophy
                </p>
                <h3 className="font-heading text-lg font-bold text-[#0B1F3A] leading-snug">
                  Build Infrastructure, Not Just a Platform.
                </h3>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Brand Family & Operating Principles (Brand Book Sections 07 & 08) */}
        <section id="brand-family" className="bg-[#FFFFFF] py-16 sm:py-20 scroll-mt-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0B1F3A]/75">
                Ecosystem Architecture
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-2 mb-8">
                The INTROYAL Brand Family
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {BRAND_FAMILY.map((brand) => (
                  <div
                    key={brand.name}
                    className="rounded-xl border border-[#0B1F3A]/10 border-t-2 border-t-[#C9A227] bg-[#F7F3E9] p-6"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0B1F3A]/75">
                      {brand.status}
                    </p>
                    <h3 className="font-heading text-base font-bold text-[#0B1F3A] mt-2">
                      {brand.name}
                    </h3>
                    <p className="text-sm text-[#0B1F3A]/75 mt-2 leading-relaxed">
                      {brand.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div id="principles" className="pt-12 border-t border-[#0B1F3A]/10 scroll-mt-24">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0B1F3A]/75">
                Standards &amp; Ethics
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-2 mb-8">
                Our Principles
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {OUR_PRINCIPLES.map((p) => (
                  <div
                    key={p.title}
                    className="rounded-xl border border-[#0B1F3A]/10 border-t-2 border-t-[#C9A227] bg-[#F7F3E9] p-6"
                  >
                    <h3 className="font-heading text-base font-bold text-[#0B1F3A]">{p.title}</h3>
                    <p className="text-sm text-[#0B1F3A]/75 mt-1.5">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Brand Voice (Malayalam · English · Arabic) & Corporate Identity */}
        <section className="bg-[#F7F3E9] py-16 sm:py-20 border-t border-[#0B1F3A]/10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="rounded-xl border border-[#0B1F3A]/10 border-l-4 border-l-[#C9A227] bg-[#FFFFFF] p-7 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#0B1F3A]/75">
                  Brand Voice &amp; Languages
                </p>
                <p className="text-sm text-[#0B1F3A]/80 leading-relaxed">
                  Clear, confident, helpful, and honest communication across{" "}
                  <strong className="text-[#0B1F3A]">English</strong>,{" "}
                  <span lang="ml" className="font-malayalam font-semibold text-[#0B1F3A]">
                    മലയാളം
                  </span>
                  , and{" "}
                  <span lang="ar" dir="rtl" className="font-arabic font-semibold text-[#0B1F3A]">
                    العربية
                  </span>
                  .
                </p>

                <div className="space-y-2.5 text-sm pt-1">
                  <div className="rounded-lg bg-[#F7F3E9] border border-[#0B1F3A]/10 p-3.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0B1F3A]/65">
                      What We Say
                    </p>
                    <p className="text-[#0B1F3A] font-medium mt-1">
                      &ldquo;We help you prepare for global trade.&rdquo;
                    </p>
                    <p lang="ml" className="font-malayalam text-xs text-[#0B1F3A]/75 mt-1">
                      ആഗോള വ്യാപാരത്തിനായി തയ്യാറെടുക്കാൻ ഞങ്ങൾ നിങ്ങളെ സഹായിക്കുന്നു.
                    </p>
                    <p lang="ar" dir="rtl" className="font-arabic text-sm text-[#0B1F3A]/80 mt-1 text-right">
                      نساعدك على الاستعداد للتجارة العالمية.
                    </p>
                  </div>

                  <div className="rounded-lg bg-[#F7F3E9] border border-[#0B1F3A]/10 p-3.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0B1F3A]/65">
                      What We Never Promise
                    </p>
                    <p className="text-[#0B1F3A]/80 mt-1">
                      &ldquo;Guaranteed buyers and export orders.&rdquo;
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-[#0B1F3A] text-[#FFFFFF] p-7 space-y-5 border border-[#C9A227]/35">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#C9A227]">
                  Corporate Identity &amp; Contact
                </p>
                <h2 className="font-heading text-xl font-bold">{INTROYAL_CONTACT.company}</h2>
                <div className="space-y-3 text-sm text-[#FFFFFF]/85">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="h-4 w-4 text-[#C9A227] shrink-0 mt-0.5" />
                    {INTROYAL_CONTACT.address}
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-[#C9A227] shrink-0" />
                    {INTROYAL_CONTACT.phone}
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 text-[#C9A227] shrink-0" />
                    {INTROYAL_CONTACT.email}
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Globe className="h-4 w-4 text-[#C9A227] shrink-0" />
                    {INTROYAL_CONTACT.website} · {INTROYAL_CONTACT.handle}
                  </p>
                </div>
                <p className="text-xs text-[#C9A227] pt-3 border-t border-[#FFFFFF]/15">
                  {INTROYAL_CONTACT.signature}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
