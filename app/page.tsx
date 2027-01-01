"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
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
import { ReadinessInquiryModal } from "@/components/readiness-inquiry-modal";
import { INTROYAL_CONTACT } from "@/lib/introyal-data";

const PILLAR_SLIDES = [
  [
    {
      title: "Trade Facilitation & Partner Connections",
      desc: "Connecting verified Kerala & Indian producers with relevant GCC and global buyers across key B2B corridors.",
      tag: "PILLAR 01 · TRADE",
      icon: Globe2,
    },
    {
      title: "Market, Country & Buyer Intelligence",
      desc: "Actionable product, country, and buyer insights so businesses know demand and standards upfront.",
      tag: "PILLAR 02 · INTELLIGENCE",
      icon: Compass,
    },
    {
      title: "AI Technology & Digital Automation",
      desc: "Modern AI tools and Trade Passport™ (In Development) built for simpler, transparent global trade.",
      tag: "PILLAR 03 · TECHNOLOGY",
      icon: Cpu,
    },
  ],
  [
    {
      title: "Market Expansion Projects",
      desc: "Dedicated expansion mandates from Kerala to India, GCC, and global markets for capable producers.",
      tag: "PILLAR 04 · PROJECTS",
      icon: TrendingUp,
    },
    {
      title: "Export Readiness & Compliance Services",
      desc: "Closing documentation, certification, and bilingual packaging gaps before cross-border deals.",
      tag: "PILLAR 05 · SERVICES",
      icon: PackageCheck,
    },
    {
      title: "Private Label & Brand Development",
      desc: "Helping MSMEs and brand owners structure export-ready private-label product lines.",
      tag: "PILLAR 06 · BRANDS",
      icon: Layers,
    },
  ],
];

const THREE_STEPS = [
  {
    num: "1",
    title: "Quick Sign-Up",
    desc: "Sign up with your mobile number, business name and pin code",
  },
  {
    num: "2",
    title: "Instant Verification",
    desc: "Submit GSTIN, IEC or business license for readiness review",
  },
  {
    num: "3",
    title: "Connect & Grow",
    desc: "Access market intelligence, Trade Passport™ insights and relevant partners",
  },
];

const GROWTH_CARDS = [
  {
    id: "trade-intelligence",
    title: "Trade & Market Intelligence",
    desc: "Spices, FMCG, agro, wellness & textiles prepared for GCC & global wholesale buyers",
    topic: "Trade & Market Intelligence",
    icon: Globe2,
  },
  {
    id: "trade-passport-brands",
    title: "Trade Passport™ & Private Label",
    desc: "Digital readiness scoring, export compliance support & brand development",
    topic: "Trade Passport™ & Private Label",
    icon: ShieldCheck,
  },
];

const BENEFITS_GRID = [
  {
    title: "Verified Business Trust",
    desc: "Trade Passport™ readiness profiles built for cross-border partner confidence",
    icon: ShieldCheck,
  },
  {
    title: "0–100 Readiness Scoring",
    desc: "Identify compliance and documentation gaps before entering export deals",
    icon: Award,
  },
  {
    title: "Private Label & Brand Support",
    desc: "Structure dependable packaging and product lines for GCC and global retail",
    icon: PackageCheck,
  },
  {
    title: "GCC & Global Intelligence",
    desc: "Actionable country, product and buyer insights from Kerala to GCC",
    icon: Compass,
  },
  {
    title: "AI & Trade Automation",
    desc: "Modern digital tools simplifying global trade preparation across corridors",
    icon: Cpu,
  },
  {
    title: "Every B2B Role Supported",
    desc: "Serving manufacturers, MSMEs, farmers, startups, private labels & buyers",
    icon: Users,
  },
];

export default function HomePage() {
  const [carouselPage, setCarouselPage] = useState<0 | 1>(0);
  const [inquiryOpen, setInquiryOpen] = useState<boolean>(false);
  const [inquiryTopic, setInquiryTopic] = useState<string>("Register with INTROYAL");
  const [heroOffset, setHeroOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const openInquiry = (topic = "Register with INTROYAL") => {
    setInquiryTopic(topic);
    setInquiryOpen(true);
  };

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setHeroOffset({ x: nx, y: ny });
  };

  const resetHeroMouse = () => {
    setHeroOffset({ x: 0, y: 0 });
  };

  const activeSlideCards = PILLAR_SLIDES[carouselPage];

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#0B1F3A]">
      <SiteHeader onOpenInquiry={openInquiry} />

      <main className="flex-1">
        {/* ============================================================
            1. HERO BANNER (Exact Udaan 545px height, 2-line h1, & staggered 9:19 phones)
           ============================================================ */}
        <section
          onMouseMove={handleHeroMouseMove}
          onMouseLeave={resetHeroMouse}
          className="relative overflow-hidden bg-[#0B1F3A] text-[#FFFFFF] lg:h-[545px]"
        >
          <div className="mx-auto h-full max-w-[1040px] px-4 sm:px-6 lg:px-8">
            <div className="grid h-full grid-cols-1 items-center gap-6 lg:grid-cols-12">
              {/* Left Copy + White CTA */}
              <div className="lg:col-span-6 pt-12 pb-6 lg:py-0 space-y-5">
                <h1 className="font-heading text-3xl font-bold tracking-tight text-[#FFFFFF] sm:text-[34px] lg:text-[35px] lg:leading-[1.22]">
                  Global <span className="text-[#C9A227]">Trade</span> Intelligence
                  <br className="hidden sm:inline" /> for Smarter Business Deals
                </h1>

                <p className="text-sm sm:text-[15px] leading-relaxed text-[#FFFFFF]/90 max-w-[450px]">
                  {INTROYAL_CONTACT.oneLiner} Build Infrastructure, Not Just a Platform.
                </p>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => openInquiry("Register with INTROYAL")}
                    className="inline-flex h-[48px] min-w-[146px] items-center justify-center rounded-lg bg-[#FFFFFF] px-6 text-sm font-bold text-[#0B1F3A] shadow-sm hover:bg-[#F7F3E9] transition-colors cursor-pointer"
                  >
                    Register now
                  </button>
                </div>
              </div>

              {/* Right Staggered Dual Mobile UI Mockups (cursor-reactive float + hover lift) */}
              <div className="lg:col-span-6 h-full flex items-end lg:items-start justify-center lg:justify-end gap-6">
                {/* Left Phone: Tall 205x445 phone starting ~122px down and cropping cleanly at bottom */}
                <div
                  className="self-end lg:self-auto lg:mt-[122px] shrink-0 transition-transform duration-300 ease-out will-change-transform motion-reduce:transform-none"
                  style={{
                    transform: `translate3d(${(heroOffset.x * -10).toFixed(1)}px, ${(heroOffset.y * -8).toFixed(1)}px, 0)`,
                  }}
                >
                  <div className="w-[205px] h-[445px] rounded-[26px] border-[5px] border-[#0B1F3A] ring-1 ring-[#FFFFFF]/30 bg-[#FFFFFF] text-[#0B1F3A] shadow-2xl overflow-hidden flex flex-col transition-all duration-300 ease-out hover:-translate-y-3 hover:scale-[1.02] hover:ring-[#C9A227]/70 motion-reduce:transform-none">
                  <div className="bg-[#0B1F3A] px-2.5 pt-3 pb-2 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <Image
                          src="/introyal-emblem.png"
                          alt=""
                          width={16}
                          height={16}
                          className="h-4 w-4 rounded-full object-contain"
                        />
                        <span className="font-heading text-[9px] font-bold tracking-wider text-[#FFFFFF]">
                          INTROYAL
                        </span>
                      </div>
                      <span className="rounded bg-[#C9A227] px-1.5 py-0.5 text-[7.5px] font-bold text-[#0B1F3A]">
                        B2B
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 rounded-md bg-[#FFFFFF] px-2 py-1 text-[8.5px] text-[#0B1F3A]/60">
                      <Search className="h-2.5 w-2.5 text-[#0B1F3A]/60 shrink-0" />
                      <span className="truncate">Search spices, FMCG, GCC...</span>
                    </div>

                    <div className="flex items-center gap-1 text-[7.5px] text-[#C9A227] font-medium">
                      <MapPin className="h-2.5 w-2.5 shrink-0" />
                      <span className="truncate">Malappuram, Kerala → GCC</span>
                    </div>
                  </div>

                  <div className="flex-1 p-2.5 space-y-2 bg-[#FFFFFF]">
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
                          <p className="font-heading text-[8.5px] font-bold text-[#0B1F3A]">
                            {tile.label}
                          </p>
                          <p className="text-[7.5px] text-[#0B1F3A]/65">{tile.sub}</p>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-3 gap-1.5 text-center">
                      {[
                        { label: "Agro", val: "Ready" },
                        { label: "Score", val: "0–100" },
                        { label: "GCC", val: "Direct" },
                      ].map((m) => (
                        <div
                          key={m.label}
                          className="rounded-md border border-[#0B1F3A]/10 bg-[#F7F3E9]/60 py-1.5 px-1"
                        >
                          <p className="text-[7px] text-[#0B1F3A]/60">{m.label}</p>
                          <p className="font-heading text-[9px] font-bold text-[#0B1F3A]">{m.val}</p>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-1.5">
                      <div className="rounded-md border border-[#0B1F3A]/10 bg-[#F7F3E9]/60 p-2">
                        <p className="text-[7.5px] font-semibold text-[#0B1F3A]/65">Readiness</p>
                        <p className="font-heading text-[10px] font-bold text-[#0B1F3A]">FSSAI · IEC</p>
                      </div>
                      <div className="rounded-md border border-[#0B1F3A]/10 bg-[#F7F3E9]/60 p-2">
                        <p className="text-[7.5px] font-semibold text-[#0B1F3A]/65">Corridor</p>
                        <p className="font-heading text-[10px] font-bold text-[#0B1F3A]">India ↔ GCC</p>
                      </div>
                    </div>

                    <div className="rounded-lg bg-[#0B1F3A] p-2.5 text-[#FFFFFF]">
                      <p className="text-[7.5px] font-semibold uppercase tracking-wider text-[#C9A227]">
                        Trade Passport™
                      </p>
                      <p className="font-heading text-[10px] font-bold mt-0.5">
                        Digital Business Identity
                      </p>
                      <p className="text-[7.5px] text-[#FFFFFF]/75 mt-0.5">
                        In Development · Sample Preview
                      </p>
                    </div>

                    <div className="rounded-lg bg-[#0B1F3A] px-2.5 py-2 flex items-center justify-between text-[8.5px] font-semibold text-[#FFFFFF]">
                      <span>Kerala → Global</span>
                      <span className="text-[#C9A227]">Get Ready →</span>
                    </div>
                  </div>
                  </div>
                </div>

                {/* Right Phone: Tall 205x445 phone cropped ~40px at top edge, ending ~135px above hero bottom */}
                <div
                  className="hidden sm:block lg:-mt-[42px] shrink-0 transition-transform duration-300 ease-out will-change-transform motion-reduce:transform-none"
                  style={{
                    transform: `translate3d(${(heroOffset.x * 14).toFixed(1)}px, ${(heroOffset.y * 10).toFixed(1)}px, 0)`,
                  }}
                >
                  <div className="flex w-[205px] h-[445px] rounded-[26px] border-[5px] border-[#0B1F3A] ring-1 ring-[#FFFFFF]/30 bg-[#FFFFFF] text-[#0B1F3A] shadow-2xl overflow-hidden flex-col transition-all duration-300 ease-out hover:translate-y-2 hover:scale-[1.02] hover:ring-[#C9A227]/70 motion-reduce:transform-none">
                  <div className="bg-[#F7F3E9] px-3 pt-10 pb-2.5 border-b border-[#0B1F3A]/10 flex items-center justify-between">
                    <div>
                      <p className="font-heading text-[9.5px] font-bold text-[#0B1F3A]">
                        Trade Passport™
                      </p>
                      <p className="text-[7.5px] text-[#0B1F3A]/65">Sample Readiness Summary</p>
                    </div>
                    <span className="rounded bg-[#0B1F3A] px-1.5 py-0.5 text-[7.5px] font-bold text-[#C9A227]">
                      92 / 100
                    </span>
                  </div>

                  <div className="flex-1 p-2.5 space-y-2 bg-[#FFFFFF]">
                    {[
                      { name: "IEC & GST Verification", status: "Sample Ready", note: "Identity Profile" },
                      { name: "APEDA / FSSAI Export Docs", status: "Sample Ready", note: "Compliance Check" },
                      { name: "GCC Bilingual Label Specs", status: "Sample Ready", note: "Arabic & English" },
                    ].map((row) => (
                      <div
                        key={row.name}
                        className="rounded-lg border border-[#0B1F3A]/10 p-2 space-y-1"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="font-heading text-[9px] font-bold text-[#0B1F3A] leading-tight">
                            {row.name}
                          </p>
                          <CheckCircle2 className="h-3 w-3 text-[#C9A227] shrink-0" />
                        </div>
                        <div className="flex items-center justify-between text-[7.5px]">
                          <span className="text-[#0B1F3A]/65">{row.note}</span>
                          <span className="rounded bg-[#F7F3E9] px-1.5 py-0.5 font-semibold text-[#0B1F3A]">
                            {row.status}
                          </span>
                        </div>
                      </div>
                    ))}

                    <div className="rounded-lg bg-[#F7F3E9] p-2 flex items-center justify-between">
                      <span className="text-[8.5px] font-semibold text-[#0B1F3A]">
                        Sample Readiness
                      </span>
                      <span className="font-heading text-[10.5px] font-extrabold text-[#0B1F3A]">
                        92%
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => openInquiry("Trade Passport™ Early Access")}
                      className="w-full rounded-lg bg-[#0B1F3A] py-2 text-[9.5px] font-bold text-[#FFFFFF] hover:bg-[#0B1F3A]/90 transition-colors cursor-pointer"
                    >
                      Start Trade Readiness
                    </button>
                  </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            2. CREAM CAROUSEL SECTION (Compact 44px top spacing matching Udaan)
           ============================================================ */}
        <section className="bg-[#F7F3E9] pt-10 pb-14 sm:pt-11 sm:pb-16">
          <div className="mx-auto max-w-[984px] px-4 sm:px-6 lg:px-0">
            <div className="text-center max-w-2xl mx-auto space-y-2.5">
              <h2 className="font-heading text-2xl sm:text-[28px] font-bold text-[#0B1F3A]">
                Trusted <span className="text-[#C9A227]">Infrastructure</span> for Businesses Across India &amp; GCC
              </h2>
              <p className="text-sm sm:text-base text-[#0B1F3A]/75">
                From manufacturers, MSMEs, and farmers to private label owners and global buyers — INTROYAL is your trade readiness partner
              </p>
              <p className="text-xs font-medium text-[#0B1F3A]/70 pt-1">
                <span className="font-bold text-[#0B1F3A]">Swipe</span> to explore pillars →
              </p>
            </div>

            <div className="relative mt-9">
              <button
                type="button"
                onClick={() => setCarouselPage(carouselPage === 0 ? 1 : 0)}
                aria-label="Previous pillars"
                className="hidden xl:inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0B1F3A] text-[#FFFFFF] hover:bg-[#C9A227] hover:text-[#0B1F3A] transition-colors cursor-pointer shadow-md absolute top-1/2 -translate-y-1/2 -left-[52px]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {activeSlideCards.map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.title}
                      className="rounded-xl border border-[#0B1F3A]/10 bg-[#FFFFFF] p-4 shadow-xs flex flex-col justify-between"
                    >
                      <div>
                        <div className="relative h-[190px] rounded-lg bg-[#0B1F3A] flex flex-col items-center justify-center p-5 text-center border border-[#C9A227]/30">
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
                          <p className="text-xs sm:text-[13px] text-[#0B1F3A]/75 leading-relaxed">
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
                className="hidden xl:inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0B1F3A] text-[#FFFFFF] hover:bg-[#C9A227] hover:text-[#0B1F3A] transition-colors cursor-pointer shadow-md absolute top-1/2 -translate-y-1/2 -right-[52px]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 flex items-center justify-center gap-2.5">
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
            3. CREAM 3-STEP ONBOARDING (Exact Udaan 984px 3-card row)
           ============================================================ */}
        <section id="get-ready" className="bg-[#F7F3E9] pb-18 pt-4 sm:pb-20 scroll-mt-20">
          <div className="mx-auto max-w-[984px] px-4 sm:px-6 lg:px-0">
            <h2 className="font-heading text-2xl sm:text-[28px] font-bold text-center text-[#0B1F3A] mb-10">
              Get Started in <span className="text-[#C9A227]">3 Simple Steps</span>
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

            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => openInquiry("Register with INTROYAL")}
                className="inline-flex h-[48px] min-w-[164px] items-center justify-center rounded-lg bg-[#0B1F3A] px-10 text-sm font-bold text-[#FFFFFF] hover:bg-[#0B1F3A]/90 transition-colors cursor-pointer"
              >
                Register now
              </button>
            </div>
          </div>
        </section>

        {/* ============================================================
            4. WHITE 2-CARD GROWTH JOURNEY (Exact Udaan 984px 2-card row)
           ============================================================ */}
        <section id="verticals" className="bg-[#FFFFFF] py-16 sm:py-20 scroll-mt-20">
          <div className="mx-auto max-w-[984px] px-4 sm:px-6 lg:px-0">
            <h2 className="font-heading text-2xl sm:text-[28px] font-bold text-center text-[#0B1F3A] mb-10">
              INTROYAL powers every step of your business{" "}
              <span className="text-[#C9A227]">growth</span> journey
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {GROWTH_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => openInquiry(card.topic)}
                    className="group rounded-2xl border border-[#0B1F3A]/10 bg-[#F7F3E9] p-9 sm:p-10 text-center shadow-sm hover:border-[#C9A227] transition-colors cursor-pointer"
                  >
                    <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#FFFFFF] border border-[#C9A227]/35 shadow-xs">
                      <Icon className="h-10 w-10 text-[#0B1F3A] group-hover:text-[#C9A227] transition-colors" />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-[#0B1F3A]">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[#0B1F3A]/75 mt-2 leading-relaxed max-w-sm mx-auto">
                      {card.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================================================
            5. WHITE 3x2 BENEFITS GRID (Exact Udaan 984px 6-card grid)
           ============================================================ */}
        <section className="bg-[#FFFFFF] pb-18 pt-2 sm:pb-20">
          <div className="mx-auto max-w-[984px] px-4 sm:px-6 lg:px-0">
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
              <h2 className="font-heading text-2xl sm:text-[28px] font-bold text-[#0B1F3A]">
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
                    className="rounded-xl border border-[#C9A227]/35 bg-[#FFFFFF] p-6 space-y-2 hover:border-[#0B1F3A]/40 transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="h-5 w-5 text-[#C9A227] shrink-0" />
                      <h3 className="font-heading text-[15px] font-bold text-[#0B1F3A]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-[#0B1F3A]/75 leading-relaxed pl-7">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================================================
            6. CREAM SECTION (Exact Udaan Screenshot 5: left 434px block + wide white button, NO extra dashboard)
           ============================================================ */}
        <section
          id="trade-passport"
          className="bg-[#F7F3E9] py-16 sm:py-20 scroll-mt-20"
        >
          <div className="mx-auto max-w-[984px] px-4 sm:px-6 lg:px-0">
            <div className="max-w-[434px] space-y-7">
              <h2 className="font-heading text-2xl sm:text-[28px] font-bold text-[#0B1F3A] leading-snug">
                Trade Anywhere, Anytime with{" "}
                <span className="text-[#C9A227]">INTROYAL</span>
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#0B1F3A] text-[#C9A227] shrink-0 mt-0.5">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm sm:text-base font-bold text-[#0B1F3A]">
                      Trade Passport™ (In Development)
                    </h3>
                    <p className="text-xs sm:text-sm text-[#0B1F3A]/75 mt-1 leading-relaxed">
                      Digital business identity showing verification status, a 0–100 readiness score, and gap guidance.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#0B1F3A] text-[#C9A227] shrink-0 mt-0.5">
                    <Globe2 className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm sm:text-base font-bold text-[#0B1F3A]">
                      Kerala → India → GCC → Global
                    </h3>
                    <p className="text-xs sm:text-sm text-[#0B1F3A]/75 mt-1 leading-relaxed">
                      Connecting manufacturers, suppliers, MSMEs, farmers, startups, private labels, exporters &amp; buyers.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#0B1F3A] text-[#C9A227] shrink-0 mt-0.5">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm sm:text-base font-bold text-[#0B1F3A]">
                      Transparent Terms &amp; Honest Voice
                    </h3>
                    <p className="text-xs sm:text-sm text-[#0B1F3A]/75 mt-1 leading-relaxed">
                      We help you prepare for global trade with factual data—never guaranteeing orders or business.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => openInquiry("Register with INTROYAL")}
                  className="inline-flex h-[48px] w-full sm:w-[434px] items-center justify-center rounded-lg border border-[#C9A227]/35 bg-[#FFFFFF] px-4 text-sm font-bold text-[#0B1F3A] shadow-sm hover:bg-[#0B1F3A] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  Get Trade Ready
                </button>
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
