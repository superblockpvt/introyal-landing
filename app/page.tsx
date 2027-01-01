"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Cpu,
  Globe2,
  Layers,
  MapPin,
  PackageCheck,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { TradePassportWidget } from "@/components/trade-passport-widget";
import { ReadinessInquiryModal } from "@/components/readiness-inquiry-modal";
import { INTROYAL_CONTACT } from "@/lib/introyal-data";

const PILLAR_SLIDES = [
  [
    {
      title: "Trade Facilitation & Partner Connections",
      quote: "Connecting verified Kerala & Indian producers with relevant GCC and global buyers.",
      desc: "Structured B2B matchmaking across Manufacturers, Suppliers, MSMEs, Farmers, Exporters, and Importers.",
      tag: "PILLAR 01 · TRADE",
      icon: Globe2,
    },
    {
      title: "Market, Country & Buyer Intelligence",
      quote: "Factual product, country, and buyer insights before you commit to a deal.",
      desc: "Actionable GCC and international market clarity so businesses know demand, pricing, and standards upfront.",
      tag: "PILLAR 02 · INTELLIGENCE",
      icon: Compass,
    },
    {
      title: "AI Technology & Digital Automation",
      quote: "Modern AI tools and digital infrastructure built for cross-border B2B trade.",
      desc: "Powering Trade Passport™ (In Development) to make global trade simpler, faster, and more transparent.",
      tag: "PILLAR 03 · TECHNOLOGY",
      icon: Cpu,
    },
  ],
  [
    {
      title: "Market Expansion Projects",
      quote: "Dedicated expansion mandates from Kerala to India, GCC, and global markets.",
      desc: "Structured cross-border business development supporting capable producers entering new international corridors.",
      tag: "PILLAR 04 · PROJECTS",
      icon: TrendingUp,
    },
    {
      title: "Export Readiness & Compliance Services",
      quote: "Closing documentation, certification, and packaging gaps before shipment.",
      desc: "Hands-on preparation across FSSAI, APEDA, IEC, and destination bilingual labelling requirements.",
      tag: "PILLAR 05 · SERVICES",
      icon: PackageCheck,
    },
    {
      title: "Private Label & Brand Development",
      quote: "Helping MSMEs and brand owners launch export-ready private-label lines.",
      desc: "Structured brand positioning, packaging readiness, and Brand Builder Network™ enablement (Planned).",
      tag: "PILLAR 06 · BRANDS",
      icon: Layers,
    },
  ],
];

const THREE_STEPS = [
  {
    num: "1",
    title: "Quick Sign-Up",
    desc: "Register with your mobile number or email, business name, and target corridor",
  },
  {
    num: "2",
    title: "Readiness Check",
    desc: "Review your GST, IEC, certifications, and Trade Passport™ score out of 100",
  },
  {
    num: "3",
    title: "Connect & Grow",
    desc: "Access market intelligence and connect with relevant GCC & global partners",
  },
];

const GROWTH_CARDS = [
  {
    id: "trade-intelligence",
    title: "Trade & Market Intelligence",
    desc: "Spices, FMCG, agro, wellness, and textiles prepared for GCC & global wholesale buyers",
    topic: "Trade & Market Intelligence",
    icon: Globe2,
  },
  {
    id: "trade-passport-brands",
    title: "Trade Passport™ & Private Label",
    desc: "Digital readiness scoring, export compliance support, and private-label brand development",
    topic: "Trade Passport™ & Private Label",
    icon: ShieldCheck,
  },
];

const BENEFITS_GRID = [
  {
    title: "Verified Business Trust",
    desc: "Trade Passport™ identity profiles built for cross-border counterparty confidence",
    icon: ShieldCheck,
  },
  {
    title: "0–100 Readiness Scoring",
    desc: "Identify compliance and documentation gaps before entering export negotiations",
    icon: Award,
  },
  {
    title: "Private Label & Brand Support",
    desc: "Structure export-ready packaging and product lines for GCC and global retail",
    icon: PackageCheck,
  },
  {
    title: "GCC & Global Intelligence",
    desc: "Practical country, product, and buyer insights focused on Kerala to GCC",
    icon: Compass,
  },
  {
    title: "AI & Trade Automation",
    desc: "Modern digital tools streamlining cross-border business preparation",
    icon: Cpu,
  },
  {
    title: "Every B2B Role Supported",
    desc: "Serving manufacturers, MSMEs, farmers, startups, private labels, exporters & buyers",
    icon: Users,
  },
];

export default function HomePage() {
  const [carouselPage, setCarouselPage] = useState<0 | 1>(0);
  const [inquiryOpen, setInquiryOpen] = useState<boolean>(false);
  const [inquiryTopic, setInquiryTopic] = useState<string>("Trade Readiness Registration");

  const openInquiry = (topic = "Trade Readiness Registration") => {
    setInquiryTopic(topic);
    setInquiryOpen(true);
  };

  const activeSlideCards = PILLAR_SLIDES[carouselPage];

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#0B1F3A]">
      <SiteHeader onOpenInquiry={openInquiry} />

      <main className="flex-1">
        {/* ============================================================
            1. HERO BANNER (Udaan Hero Layout in INTROYAL Navy & Gold)
           ============================================================ */}
        <section className="relative overflow-hidden bg-[#0B1F3A] text-[#FFFFFF]">
          <div className="mx-auto max-w-6xl px-4 pt-14 pb-0 sm:px-6 lg:px-8 lg:pt-16">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              {/* Left Copy + Primary CTA */}
              <div className="lg:col-span-6 pb-12 lg:pb-20 space-y-6">
                <h1 className="font-heading text-3xl font-bold tracking-tight text-[#FFFFFF] sm:text-4xl lg:text-[44px] lg:leading-[1.16]">
                  Global <span className="text-[#C9A227]">Trade</span> Intelligence for
                  Smarter Business Deals
                </h1>

                <p className="text-base sm:text-[17px] leading-relaxed text-[#FFFFFF]/90 max-w-lg">
                  {INTROYAL_CONTACT.oneLiner} Build Infrastructure, Not Just a Platform.
                </p>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => openInquiry("Trade Readiness Registration")}
                    className="rounded-lg bg-[#FFFFFF] px-8 py-3.5 text-sm font-bold text-[#0B1F3A] shadow-sm hover:bg-[#F7F3E9] transition-colors cursor-pointer"
                  >
                    Register now
                  </button>
                </div>
              </div>

              {/* Right Staggered Dual Mobile UI Mockups (Udaan-style visual showcase) */}
              <div className="lg:col-span-6 flex items-end justify-center lg:justify-end gap-4 sm:gap-5 pt-2">
                {/* Left Phone: INTROYAL Discovery & Verticals Screen */}
                <div className="w-[225px] sm:w-[245px] rounded-t-[28px] border-x-[6px] border-t-[6px] border-[#0B1F3A] ring-1 ring-[#FFFFFF]/25 bg-[#FFFFFF] text-[#0B1F3A] shadow-2xl overflow-hidden shrink-0">
                  {/* Top App Bar */}
                  <div className="bg-[#0B1F3A] px-3 pt-3 pb-2.5 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <Image
                          src="/introyal-emblem.png"
                          alt=""
                          width={18}
                          height={18}
                          className="h-4.5 w-4.5 rounded-full object-contain"
                        />
                        <span className="font-heading text-[10px] font-bold tracking-wider text-[#FFFFFF]">
                          INTROYAL
                        </span>
                      </div>
                      <span className="rounded bg-[#C9A227] px-1.5 py-0.5 text-[8px] font-bold text-[#0B1F3A]">
                        B2B
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 rounded-md bg-[#FFFFFF] px-2 py-1.5 text-[9px] text-[#0B1F3A]/60">
                      <Search className="h-3 w-3 text-[#0B1F3A]/60 shrink-0" />
                      <span className="truncate">Search corridors, readiness...</span>
                    </div>

                    <div className="flex items-center gap-1 text-[8px] text-[#C9A227] font-medium">
                      <MapPin className="h-2.5 w-2.5 shrink-0" />
                      <span className="truncate">Malappuram, Kerala → GCC</span>
                    </div>
                  </div>

                  {/* Mini Category Tiles */}
                  <div className="p-2.5 space-y-2.5 bg-[#FFFFFF]">
                    <div className="grid grid-cols-3 gap-1.5 text-center">
                      {[
                        { label: "Spices", sub: "GCC" },
                        { label: "FMCG", sub: "Brands" },
                        { label: "Wellness", sub: "Export" },
                      ].map((tile) => (
                        <div
                          key={tile.label}
                          className="rounded-lg bg-[#F7F3E9] border border-[#C9A227]/30 py-2 px-1"
                        >
                          <p className="font-heading text-[9px] font-bold text-[#0B1F3A]">
                            {tile.label}
                          </p>
                          <p className="text-[8px] text-[#0B1F3A]/65">{tile.sub}</p>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-1.5">
                      <div className="rounded-md border border-[#0B1F3A]/10 bg-[#F7F3E9]/60 p-2">
                        <p className="text-[8px] font-semibold text-[#0B1F3A]/65">Readiness</p>
                        <p className="font-heading text-xs font-bold text-[#0B1F3A]">0–100 Score</p>
                      </div>
                      <div className="rounded-md border border-[#0B1F3A]/10 bg-[#F7F3E9]/60 p-2">
                        <p className="text-[8px] font-semibold text-[#0B1F3A]/65">Corridor</p>
                        <p className="font-heading text-xs font-bold text-[#0B1F3A]">India ↔ GCC</p>
                      </div>
                    </div>

                    <div className="rounded-lg bg-[#0B1F3A] p-2.5 text-[#FFFFFF]">
                      <p className="text-[8px] font-semibold uppercase tracking-wider text-[#C9A227]">
                        Trade Passport™
                      </p>
                      <p className="font-heading text-[10px] font-bold mt-0.5">
                        Digital Business Identity
                      </p>
                      <p className="text-[8px] text-[#FFFFFF]/75 mt-0.5">
                        In Development · Sample Preview
                      </p>
                    </div>

                    <div className="rounded-lg bg-[#0B1F3A] px-2.5 py-2 flex items-center justify-between text-[9px] font-semibold text-[#FFFFFF]">
                      <span>Kerala → Global</span>
                      <span className="text-[#C9A227]">Get Ready →</span>
                    </div>
                  </div>
                </div>

                {/* Right Phone: Elevated Trade Passport Checklist Screen (hidden on very small phones to stay neat) */}
                <div className="hidden sm:block w-[235px] mb-6 rounded-[28px] border-[6px] border-[#0B1F3A] ring-1 ring-[#FFFFFF]/25 bg-[#FFFFFF] text-[#0B1F3A] shadow-2xl overflow-hidden shrink-0">
                  <div className="bg-[#F7F3E9] px-3.5 py-3 border-b border-[#0B1F3A]/10 flex items-center justify-between">
                    <div>
                      <p className="font-heading text-[10px] font-bold text-[#0B1F3A]">
                        Trade Passport™
                      </p>
                      <p className="text-[8px] text-[#0B1F3A]/65">Sample Readiness Summary</p>
                    </div>
                    <span className="rounded bg-[#0B1F3A] px-1.5 py-0.5 text-[8px] font-bold text-[#C9A227]">
                      92 / 100
                    </span>
                  </div>

                  <div className="p-3 space-y-2.5 bg-[#FFFFFF]">
                    {[
                      { name: "IEC & GST Verification", status: "Sample Ready", note: "Identity Profile" },
                      { name: "APEDA / FSSAI Export Docs", status: "Sample Ready", note: "Compliance Check" },
                      { name: "GCC Bilingual Label Specs", status: "Sample Ready", note: "Arabic & English" },
                    ].map((row) => (
                      <div
                        key={row.name}
                        className="rounded-lg border border-[#0B1F3A]/10 p-2.5 space-y-1"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="font-heading text-[9.5px] font-bold text-[#0B1F3A] leading-tight">
                            {row.name}
                          </p>
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#C9A227] shrink-0" />
                        </div>
                        <div className="flex items-center justify-between text-[8px]">
                          <span className="text-[#0B1F3A]/65">{row.note}</span>
                          <span className="rounded bg-[#F7F3E9] px-1.5 py-0.5 font-semibold text-[#0B1F3A]">
                            {row.status}
                          </span>
                        </div>
                      </div>
                    ))}

                    <div className="rounded-lg bg-[#F7F3E9] p-2.5 flex items-center justify-between">
                      <span className="text-[9px] font-semibold text-[#0B1F3A]">
                        Sample Readiness
                      </span>
                      <span className="font-heading text-[11px] font-extrabold text-[#0B1F3A]">
                        92%
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => openInquiry("Trade Passport™ Early Access")}
                      className="w-full rounded-lg bg-[#0B1F3A] py-2 text-[10px] font-bold text-[#FFFFFF] hover:bg-[#0B1F3A]/90 transition-colors cursor-pointer"
                    >
                      Start Trade Readiness
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            2. CREAM CAROUSEL SECTION (Udaan Section 2 Structure)
           ============================================================ */}
        <section className="bg-[#F7F3E9] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                Trusted <span className="text-[#C9A227]">Infrastructure</span> for Businesses Across India &amp; GCC
              </h2>
              <p className="text-sm sm:text-base text-[#0B1F3A]/75">
                From manufacturers, MSMEs, and farmers to private label owners and global buyers — INTROYAL prepares your business for global trade
              </p>
              <p className="text-xs font-medium text-[#0B1F3A]/70 pt-1">
                <span className="font-bold text-[#0B1F3A]">Explore</span> our 6 core pillars →
              </p>
            </div>

            <div className="relative mt-10 flex items-center gap-3 sm:gap-5">
              <button
                type="button"
                onClick={() => setCarouselPage(carouselPage === 0 ? 1 : 0)}
                aria-label="Previous pillars"
                className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0B1F3A] text-[#FFFFFF] hover:bg-[#C9A227] hover:text-[#0B1F3A] transition-colors cursor-pointer shrink-0 shadow-md"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
                {activeSlideCards.map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.title}
                      className="rounded-xl border border-[#0B1F3A]/10 bg-[#FFFFFF] p-4 shadow-xs flex flex-col justify-between"
                    >
                      <div>
                        {/* Visual Banner Frame */}
                        <div className="relative h-40 rounded-lg bg-[#0B1F3A] flex flex-col items-center justify-center p-5 text-center overflow-hidden border border-[#C9A227]/30">
                          <span className="text-[10px] font-semibold uppercase tracking-widest text-[#C9A227] mb-3">
                            {card.tag}
                          </span>
                          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#C9A227] text-[#0B1F3A] shadow-md">
                            <Icon className="h-6 w-6" />
                          </div>
                        </div>

                        <div className="pt-4 px-1 text-center space-y-2">
                          <h3 className="font-heading text-base font-bold text-[#0B1F3A] leading-snug">
                            &ldquo;{card.title}&rdquo;
                          </h3>
                          <p className="text-xs sm:text-sm text-[#0B1F3A]/75 leading-relaxed">
                            {card.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setCarouselPage(carouselPage === 0 ? 1 : 0)}
                aria-label="Next pillars"
                className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0B1F3A] text-[#FFFFFF] hover:bg-[#C9A227] hover:text-[#0B1F3A] transition-colors cursor-pointer shrink-0 shadow-md"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Pagination Dots + Mobile Prev/Next */}
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setCarouselPage(0)}
                aria-label="Show pillars 1 to 3"
                className={`h-2.5 w-2.5 rounded-full transition-colors cursor-pointer ${
                  carouselPage === 0 ? "bg-[#0B1F3A]" : "bg-[#0B1F3A]/25"
                }`}
              />
              <button
                type="button"
                onClick={() => setCarouselPage(1)}
                aria-label="Show pillars 4 to 6"
                className={`h-2.5 w-2.5 rounded-full transition-colors cursor-pointer ${
                  carouselPage === 1 ? "bg-[#0B1F3A]" : "bg-[#0B1F3A]/25"
                }`}
              />
            </div>
          </div>
        </section>

        {/* ============================================================
            3. CREAM 3-STEP ONBOARDING (Udaan Section 3 Structure)
           ============================================================ */}
        <section id="get-ready" className="bg-[#F7F3E9] pb-18 pt-6 sm:pb-22 border-b border-[#0B1F3A]/10 scroll-mt-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-center text-[#0B1F3A] mb-10">
              Get Trade-Ready in <span className="text-[#C9A227]">3 Simple Steps</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {THREE_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="rounded-xl border border-[#0B1F3A]/10 bg-[#FFFFFF] p-8 text-center shadow-2xs space-y-4"
                >
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#F7F3E9] border border-[#C9A227]/40 font-heading text-2xl font-bold text-[#0B1F3A]">
                    {step.num}
                  </div>
                  <h3 className="font-heading text-base font-bold text-[#0B1F3A]">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#0B1F3A]/75 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center space-y-3">
              <button
                type="button"
                onClick={() => openInquiry("Trade Readiness Registration")}
                className="rounded-lg bg-[#0B1F3A] px-12 py-3.5 text-sm font-bold text-[#FFFFFF] hover:bg-[#0B1F3A]/90 transition-colors cursor-pointer"
              >
                Register now
              </button>
              <p className="text-xs text-[#0B1F3A]/65">
                A Trade Passport does not guarantee orders or business.
              </p>
            </div>
          </div>
        </section>

        {/* ============================================================
            4. WHITE 2-CARD GROWTH JOURNEY (Udaan Section 4 Structure)
           ============================================================ */}
        <section id="verticals" className="bg-[#FFFFFF] py-16 sm:py-20 scroll-mt-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-center text-[#0B1F3A] mb-10">
              INTROYAL powers every step of your business{" "}
              <span className="text-[#C9A227]">growth</span> journey
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {GROWTH_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => openInquiry(card.topic)}
                    className="group rounded-2xl border border-[#0B1F3A]/10 bg-[#F7F3E9] p-9 sm:p-10 text-center shadow-sm hover:border-[#C9A227] transition-colors cursor-pointer"
                  >
                    <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-2xl bg-[#FFFFFF] border border-[#C9A227]/35 shadow-xs">
                      <Icon className="h-11 w-11 text-[#0B1F3A] group-hover:text-[#C9A227] transition-colors" />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-[#0B1F3A]">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[#0B1F3A]/75 mt-2.5 leading-relaxed max-w-sm mx-auto">
                      {card.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================================================
            5. WHITE 3x2 BENEFITS GRID (Udaan Section 5 Structure)
           ============================================================ */}
        <section className="bg-[#FFFFFF] pb-18 pt-4 sm:pb-22">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12 space-y-2.5">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                Built for <span className="text-[#C9A227]">growing</span> businesses with
                INTROYAL’s trade intelligence
              </h2>
              <p className="text-sm sm:text-base text-[#0B1F3A]/75">
                Smarter intelligence. Trusted partners. Stronger global deals.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {BENEFITS_GRID.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-[#C9A227]/35 bg-[#FFFFFF] p-6 space-y-2.5 hover:border-[#0B1F3A]/40 transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="h-5 w-5 text-[#C9A227] shrink-0" />
                      <h3 className="font-heading text-base font-bold text-[#0B1F3A]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[#0B1F3A]/75 leading-relaxed pl-7">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================================================
            6. CREAM TRADE PASSPORT™ SHOWCASE (Udaan Section 6 Structure)
           ============================================================ */}
        <section
          id="trade-passport"
          className="bg-[#F7F3E9] py-16 sm:py-20 border-t border-[#0B1F3A]/10 scroll-mt-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-7">
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                  Prepare Anywhere, Anytime with{" "}
                  <span className="text-[#C9A227]">INTROYAL</span>
                </h2>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B1F3A] text-[#C9A227] shrink-0">
                      <Sparkles className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-bold text-[#0B1F3A]">
                        Trade Passport™ (In Development)
                      </h3>
                      <p className="text-sm text-[#0B1F3A]/75 mt-1 leading-relaxed">
                        A digital business identity showing verification status, a Trade Readiness Score out of 100, and practical gap-closure guidance.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B1F3A] text-[#C9A227] shrink-0">
                      <Globe2 className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-bold text-[#0B1F3A]">
                        Kerala → India → GCC → Global
                      </h3>
                      <p className="text-sm text-[#0B1F3A]/75 mt-1 leading-relaxed">
                        Connecting manufacturers, suppliers, MSMEs, farmers, startups, private labels, exporters, importers, and global buyers.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B1F3A] text-[#C9A227] shrink-0">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-bold text-[#0B1F3A]">
                        Transparent Terms &amp; Honest Voice
                      </h3>
                      <p className="text-sm text-[#0B1F3A]/75 mt-1 leading-relaxed">
                        We help you prepare for global trade with factual intelligence—never guaranteeing orders or commercial outcomes.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => openInquiry("Trade Passport™ Early Access")}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#0B1F3A]/15 bg-[#FFFFFF] px-10 py-3.5 text-sm font-bold text-[#0B1F3A] shadow-xs hover:bg-[#0B1F3A] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                  >
                    Get Trade Ready
                    <ArrowRight className="h-4 w-4 text-[#C9A227]" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <TradePassportWidget onOpenInquiry={openInquiry} />
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter onOpenInquiry={openInquiry} />

      <ReadinessInquiryModal
        open={inquiryOpen}
        initialTopic={inquiryTopic}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}
