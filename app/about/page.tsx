import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import {
  BRAND_FAMILY,
  INTROYAL_CONTACT,
  OUR_PRINCIPLES,
} from "@/lib/introyal-data";

export const metadata: Metadata = {
  title: "About INTROYAL Private Limited | Trade Intelligence Infrastructure",
  description:
    "About INTROYAL Private Limited—our vision, mission, philosophy, Brand Family, operating principles, and Kerala-to-GCC global trade mission.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#0B1F3A]">
      <SiteHeader />

      <main className="flex-1">
        {/* Breadcrumb Strip (matches udaan.com/about-us) */}
        <div className="border-b border-[#0B1F3A]/10 bg-[#FFFFFF]">
          <div className="mx-auto max-w-[984px] px-4 py-3 sm:px-6 lg:px-0">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium">
              <Link href="/" className="text-[#0B1F3A]/60 hover:text-[#0B1F3A] transition-colors">
                Home
              </Link>
              <span className="text-[#0B1F3A]/40">/</span>
              <span className="font-semibold text-[#C9A227]">About us</span>
            </nav>
          </div>
        </div>

        {/* 1. About INTROYAL Editorial Block (#FFFFFF, narrow reading column like udaan.com/about-us) */}
        <section className="bg-[#FFFFFF] py-14 sm:py-16">
          <div className="mx-auto max-w-[984px] px-4 sm:px-6 lg:px-0">
            <div className="max-w-[660px] space-y-5">
              <h1 className="font-heading text-3xl sm:text-[32px] font-bold tracking-tight text-[#0B1F3A]">
                About INTROYAL
              </h1>

              <div className="space-y-4 text-sm sm:text-[15px] leading-[1.7] text-[#0B1F3A]/80">
                <p>
                  {INTROYAL_CONTACT.company} is a global trade technology company from Kerala, India, building AI-powered trade intelligence and trusted business connections. {INTROYAL_CONTACT.oneLiner}
                </p>
                <p>
                  INTROYAL operates across six core areas: export-import facilitation (Trade), market, product, country and buyer insights (Intelligence), AI tools and automation (Technology), market expansion mandates (Projects), export readiness and documentation support (Services), and private label development (Brands).
                </p>
                <p>
                  Our flagship product, <strong className="text-[#0B1F3A]">Trade Passport™</strong> (currently in development), is a digital business identity showing how ready a business is to trade—combining business and product profiles, verification status, a Trade Readiness Score out of 100, gap-closure guidance, and matching with relevant buyers.
                </p>
                <p>
                  Headquartered in Malappuram, Kerala, INTROYAL serves manufacturers, suppliers, MSMEs, farmers, startups, private label owners, exporters, importers, and buyers—starting in Kerala and India with a focused priority on GCC and global markets.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Vision, Mission & Philosophy (#F7F3E9 Cream band, clean 3-column white cards matching Udaan Founders band) */}
        <section className="bg-[#F7F3E9] py-14 sm:py-16">
          <div className="mx-auto max-w-[984px] px-4 sm:px-6 lg:px-0">
            <div className="mb-8 space-y-1.5">
              <h2 className="font-heading text-2xl sm:text-[28px] font-bold text-[#0B1F3A]">
                Vision, Mission &amp; Philosophy
              </h2>
              <p className="text-sm text-[#0B1F3A]/75">
                Building trade intelligence infrastructure for simpler, more trusted global deals.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-xl bg-[#FFFFFF] border border-[#0B1F3A]/10 p-7 shadow-xs space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C9A227]">
                  Vision
                </p>
                <h3 className="font-heading text-lg font-bold text-[#0B1F3A] leading-snug">
                  World&apos;s Trade Intelligence Infrastructure
                </h3>
                <p className="text-sm text-[#0B1F3A]/75 leading-relaxed">
                  To become the World&apos;s Trade Intelligence Infrastructure.
                </p>
              </div>

              <div className="rounded-xl bg-[#FFFFFF] border border-[#0B1F3A]/10 p-7 shadow-xs space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C9A227]">
                  Mission
                </p>
                <h3 className="font-heading text-lg font-bold text-[#0B1F3A] leading-snug">
                  Accessible Global Trade
                </h3>
                <p className="text-sm text-[#0B1F3A]/75 leading-relaxed">
                  To make global trade simpler, more trusted and more accessible for businesses of every size.
                </p>
              </div>

              <div className="rounded-xl bg-[#FFFFFF] border border-[#0B1F3A]/10 p-7 shadow-xs space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C9A227]">
                  Philosophy
                </p>
                <h3 className="font-heading text-lg font-bold text-[#0B1F3A] leading-snug">
                  Infrastructure First
                </h3>
                <p className="text-sm text-[#0B1F3A]/75 leading-relaxed">
                  Build Infrastructure, Not Just a Platform.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Brand Family, Operating Principles & Brand Voice (#FFFFFF) */}
        <section id="brand-family" className="bg-[#FFFFFF] py-14 sm:py-16 scroll-mt-20">
          <div className="mx-auto max-w-[984px] px-4 sm:px-6 lg:px-0 space-y-14">
            <div className="space-y-6">
              <h2 className="font-heading text-2xl sm:text-[28px] font-bold text-[#0B1F3A]">
                The INTROYAL Brand Family
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {BRAND_FAMILY.map((brand) => (
                  <div
                    key={brand.name}
                    className="rounded-xl border border-[#0B1F3A]/10 bg-[#F7F3E9] p-6 space-y-2"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0B1F3A]/65">
                      {brand.status}
                    </p>
                    <h3 className="font-heading text-base font-bold text-[#0B1F3A]">
                      {brand.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#0B1F3A]/75 leading-relaxed">
                      {brand.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div id="principles" className="space-y-6 pt-10 border-t border-[#0B1F3A]/10 scroll-mt-24">
              <h2 className="font-heading text-2xl sm:text-[28px] font-bold text-[#0B1F3A]">
                Our Principles
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {OUR_PRINCIPLES.map((p) => (
                  <div
                    key={p.title}
                    className="rounded-xl border border-[#C9A227]/35 bg-[#FFFFFF] p-6 space-y-1.5"
                  >
                    <h3 className="font-heading text-base font-bold text-[#0B1F3A]">{p.title}</h3>
                    <p className="text-sm text-[#0B1F3A]/75">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 pt-10 border-t border-[#0B1F3A]/10 max-w-[660px]">
              <h2 className="font-heading text-xl font-bold text-[#0B1F3A]">
                Brand Voice &amp; Languages
              </h2>
              <p className="text-sm text-[#0B1F3A]/80 leading-relaxed">
                Clear, confident, helpful, and honest communication in simple{" "}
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
              <div className="rounded-xl border border-[#0B1F3A]/10 bg-[#F7F3E9] p-5 space-y-2 text-sm">
                <p className="text-[#0B1F3A] font-medium">
                  &ldquo;We help you prepare for global trade.&rdquo;
                </p>
                <p lang="ml" className="font-malayalam text-xs text-[#0B1F3A]/75">
                  ആഗോള വ്യാപാരത്തിനായി തയ്യാറെടുക്കാൻ ഞങ്ങൾ നിങ്ങളെ സഹായിക്കുന്നു.
                </p>
                <p lang="ar" dir="rtl" className="font-arabic text-sm text-[#0B1F3A]/80 text-right">
                  نساعدك على الاستعداد للتجارة العالمية.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Corporate & Compliance Details (#F7F3E9 band matching udaan.com/about-us bottom band) */}
        <section className="bg-[#F7F3E9] py-12 sm:py-14 border-t border-[#0B1F3A]/10">
          <div className="mx-auto max-w-[984px] px-4 sm:px-6 lg:px-0 space-y-2.5">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#0B1F3A]">
              Corporate &amp; compliance details
            </h2>
            <p className="text-sm text-[#0B1F3A]/75">
              {INTROYAL_CONTACT.company} · {INTROYAL_CONTACT.address} · {INTROYAL_CONTACT.phone} ·{" "}
              {INTROYAL_CONTACT.email} · {INTROYAL_CONTACT.website} ({INTROYAL_CONTACT.handle})
            </p>
            <p className="text-xs text-[#0B1F3A]/65">
              {INTROYAL_CONTACT.signature} ·{" "}
              <Link href="/terms" className="underline hover:text-[#0B1F3A]">
                View Terms &amp; Conditions
              </Link>
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
