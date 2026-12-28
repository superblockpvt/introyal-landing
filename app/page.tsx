"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Cpu,
  Globe2,
  Layers,
  Mail,
  MapPin,
  PackageCheck,
  Phone,
  Search,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { TradePassportWidget } from "@/components/trade-passport-widget";
import { CorridorMapSvg } from "@/components/corridor-map-svg";
import { ReadinessInquiryModal } from "@/components/readiness-inquiry-modal";
import {
  HOW_IT_WORKS_STEPS,
  INTROYAL_CONTACT,
  JOURNEY_STAGES,
  PROBLEMS_WE_SOLVE,
  TRADE_CATEGORIES,
  TRADE_JOURNEYS,
  TRADE_PASSPORT_CAPABILITIES,
  WHAT_WE_DO,
  WHO_WE_SERVE,
} from "@/lib/introyal-data";

const PILLAR_ICONS = [Globe2, Compass, Cpu, TrendingUp, PackageCheck, Layers];
const ONBOARDING_STEPS = ["Register", "Verify", "Prepare", "Match", "Trade", "Grow"];

export default function HomePage() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(TRADE_CATEGORIES[0].id);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeJourneyKey, setActiveJourneyKey] = useState<
    "buyer" | "supplier" | "private-label" | "gcc"
  >("buyer");
  const [inquiryOpen, setInquiryOpen] = useState<boolean>(false);
  const [inquiryTopic, setInquiryTopic] = useState<string>("Trade Readiness Assessment");

  const openInquiry = (topic = "Trade Readiness Assessment") => {
    setInquiryTopic(topic);
    setInquiryOpen(true);
  };

  const selectJourneyAndScroll = (
    key: "buyer" | "supplier" | "private-label" | "gcc"
  ) => {
    setActiveJourneyKey(key);
    const el = document.getElementById("trade-journeys");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return TRADE_CATEGORIES;
    return TRADE_CATEGORIES.filter(
      (cat) =>
        cat.name.toLowerCase().includes(q) ||
        cat.tagline.toLowerCase().includes(q) ||
        cat.corridorFocus.toLowerCase().includes(q) ||
        cat.sampleCommodities.some((c) => c.toLowerCase().includes(q)) ||
        cat.readinessChecks.some((r) => r.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const activeCategory =
    filteredCategories.find((c) => c.id === selectedCategoryId) ||
    filteredCategories[0] ||
    TRADE_CATEGORIES[0];

  const activeJourney =
    TRADE_JOURNEYS.find((j) => j.key === activeJourneyKey) || TRADE_JOURNEYS[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#0B1F3A]">
      <SiteHeader onOpenInquiry={openInquiry} />

      <main className="flex-1">
        {/* ============================================================
            1. HERO — CLEAR POSITIONING & DUAL B2B ENTRY POINTS
           ============================================================ */}
        <section className="bg-[#0B1F3A] text-[#FFFFFF]">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A227]">
                  INTROYAL Private Limited · Kerala · India · GCC · Global
                </p>

                <h1 className="font-heading text-3xl font-bold tracking-tight text-[#FFFFFF] sm:text-4xl lg:text-[46px] lg:leading-[1.14]">
                  Trade Intelligence for{" "}
                  <span className="text-[#C9A227]">Smarter</span> Global Deals.
                </h1>

                <p className="text-base sm:text-lg leading-relaxed text-[#FFFFFF]/85 max-w-xl">
                  INTROYAL Private Limited is a global trade technology company from Kerala, India, building AI-powered trade intelligence and trusted business connections.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => openInquiry("Trade Readiness Assessment")}
                    className="rounded-lg bg-[#FFFFFF] px-7 py-3.5 text-sm font-semibold text-[#0B1F3A] hover:bg-[#F7F3E9] transition-colors cursor-pointer"
                  >
                    Get Trade Ready
                  </button>
                  <a
                    href="#trade-passport"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#C9A227]/60 px-5 py-3.5 text-sm font-medium text-[#FFFFFF] hover:bg-[#FFFFFF]/10 transition-colors"
                  >
                    Explore Trade Passport™
                    <ArrowRight className="h-4 w-4 text-[#C9A227]" />
                  </a>
                </div>
              </div>

              {/* Architectural Hero Overview Panel */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-[#C9A227]/40 bg-[#FFFFFF]/5 p-6 sm:p-7 space-y-5">
                  <div className="flex items-center justify-between border-b border-[#FFFFFF]/15 pb-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-widest text-[#C9A227]">
                        B2B Infrastructure
                      </p>
                      <p className="font-heading text-base font-bold text-[#FFFFFF] mt-0.5">
                        Build Infrastructure, Not Just a Platform.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3.5">
                    <div className="rounded-xl border border-[#FFFFFF]/10 bg-[#0B1F3A] p-4">
                      <p className="font-heading text-sm font-bold text-[#FFFFFF]">
                        1. AI Trade Intelligence
                      </p>
                      <p className="text-xs text-[#FFFFFF]/75 mt-1 leading-relaxed">
                        Market, product, country, and buyer insights for informed cross-border decisions.
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#FFFFFF]/10 bg-[#0B1F3A] p-4">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-heading text-sm font-bold text-[#FFFFFF]">
                          2. Trade Passport™
                        </p>
                        <span className="rounded border border-[#C9A227]/50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#C9A227]">
                          In Development
                        </span>
                      </div>
                      <p className="text-xs text-[#FFFFFF]/75 mt-1 leading-relaxed">
                        Digital business identity with a readiness score out of 100 and gap-closure guidance.
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#FFFFFF]/10 bg-[#0B1F3A] p-4">
                      <p className="font-heading text-sm font-bold text-[#FFFFFF]">
                        3. Trusted Partner Connections
                      </p>
                      <p className="text-xs text-[#FFFFFF]/75 mt-1 leading-relaxed">
                        Connecting Kerala and Indian producers with relevant GCC and global buyers.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => selectJourneyAndScroll("buyer")}
                      className="rounded-lg border border-[#FFFFFF]/20 bg-[#FFFFFF]/5 px-3 py-2.5 text-xs font-semibold text-[#FFFFFF] hover:border-[#C9A227] transition-colors cursor-pointer text-center"
                    >
                      For Buyers →
                    </button>
                    <button
                      type="button"
                      onClick={() => selectJourneyAndScroll("supplier")}
                      className="rounded-lg border border-[#FFFFFF]/20 bg-[#FFFFFF]/5 px-3 py-2.5 text-xs font-semibold text-[#FFFFFF] hover:border-[#C9A227] transition-colors cursor-pointer text-center"
                    >
                      For Suppliers →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            2. BUSINESS CATEGORY DISCOVERY
           ============================================================ */}
        <section id="business-categories" className="bg-[#FFFFFF] py-18 sm:py-22 scroll-mt-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-16">
            <div>
              <div className="max-w-2xl mb-10">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#0B1F3A]/75">
                  Who We Serve · Business Categories
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-2">
                  Built for Every Link in the B2B Trade Ecosystem
                </h2>
                <p className="text-sm sm:text-base text-[#0B1F3A]/75 mt-2">
                  Starting in Kerala and India with a focused priority on GCC markets, select your business role to view the relevant trade journey.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {WHO_WE_SERVE.map((group) => (
                  <div
                    key={group.label}
                    className="rounded-xl border border-[#0B1F3A]/15 border-t-2 border-t-[#C9A227] bg-[#FFFFFF] p-6 flex flex-col justify-between gap-4 hover:border-[#0B1F3A]/35 transition-colors"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0B1F3A]/65">
                          {group.focus}
                        </span>
                        <Building2 className="h-4 w-4 text-[#C9A227] shrink-0" />
                      </div>
                      <h3 className="font-heading text-lg font-bold text-[#0B1F3A]">
                        {group.label}
                      </h3>
                      <p className="text-sm text-[#0B1F3A]/75 leading-relaxed">
                        {group.desc}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => selectJourneyAndScroll(group.journeyKey)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A] hover:underline decoration-[#C9A227] underline-offset-4 cursor-pointer self-start pt-2"
                    >
                      {group.actionLabel}
                      <ArrowRight className="h-3.5 w-3.5 text-[#C9A227]" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Industry & Corridor Explorer (Illustrative Preview) */}
            <div id="trade-categories" className="pt-14 border-t border-[#0B1F3A]/10 scroll-mt-24">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#0B1F3A]/75">
                      Illustrative Industry Verticals
                    </p>
                    <span className="rounded-md border border-[#0B1F3A]/15 bg-[#F7F3E9] px-2.5 py-0.5 text-[11px] font-semibold text-[#0B1F3A]">
                      Illustrative Preview · Not Live Listings
                    </span>
                  </div>
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0B1F3A] mt-2">
                    Explore Sample Trade Readiness Verticals
                  </h3>
                </div>

                <div className="flex items-center gap-2 rounded-lg border border-[#0B1F3A]/15 bg-[#F7F3E9] px-3.5 py-2 w-full md:w-72">
                  <Search className="h-4 w-4 text-[#0B1F3A]/60 shrink-0" />
                  <input
                    id="vertical-search"
                    name="verticalSearch"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter industry verticals..."
                    className="w-full bg-transparent text-sm text-[#0B1F3A] placeholder:text-[#0B1F3A]/55 focus:outline-none"
                  />
                </div>
              </div>

              {filteredCategories.length === 0 ? (
                <div className="rounded-xl border border-[#0B1F3A]/15 bg-[#F7F3E9] p-8 text-center space-y-2">
                  <p className="font-heading text-base font-bold text-[#0B1F3A]">
                    No verticals matched &ldquo;{searchQuery}&rdquo;
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="text-sm font-semibold text-[#0B1F3A] underline cursor-pointer"
                  >
                    Clear filter
                  </button>
                </div>
              ) : (
                <>
                  <div
                    role="tablist"
                    aria-label="Illustrative trade readiness verticals"
                    className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-6"
                  >
                    {filteredCategories.map((cat) => {
                      const isSelected = activeCategory.id === cat.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          onClick={() => setSelectedCategoryId(cat.id)}
                          className={`flex items-center justify-center min-h-[42px] rounded-lg border px-3 py-2 text-xs sm:text-[13px] font-medium text-center leading-snug transition-colors cursor-pointer ${
                            isSelected
                              ? "border-[#0B1F3A] bg-[#0B1F3A] text-[#FFFFFF]"
                              : "border-[#0B1F3A]/15 bg-[#F7F3E9] text-[#0B1F3A] hover:border-[#0B1F3A]"
                          }`}
                        >
                          {cat.shortName}
                        </button>
                      );
                    })}
                  </div>

                  <div className="rounded-2xl border border-[#0B1F3A]/15 bg-[#F7F3E9] p-6 sm:p-8">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#0B1F3A]/10">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#0B1F3A]/70">
                          {activeCategory.badge} · {activeCategory.corridorFocus}
                        </p>
                        <h4 className="font-heading text-xl font-bold text-[#0B1F3A] mt-1">
                          {activeCategory.name}
                        </h4>
                        <p className="text-sm text-[#0B1F3A]/75 mt-1.5 max-w-2xl">
                          {activeCategory.tagline}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => openInquiry(`Category Readiness: ${activeCategory.name}`)}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B1F3A] px-5 py-3 text-sm font-semibold text-[#FFFFFF] hover:bg-[#0B1F3A]/90 transition-colors cursor-pointer shrink-0"
                      >
                        Enquire on {activeCategory.shortName}
                        <ArrowRight className="h-4 w-4 text-[#C9A227]" />
                      </button>
                    </div>

                    <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="rounded-xl bg-[#FFFFFF] border border-[#0B1F3A]/10 p-5">
                        <p className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A]/65 mb-3">
                          Illustrative Product Scope
                        </p>
                        <ul className="space-y-2 text-sm text-[#0B1F3A]/85">
                          {activeCategory.sampleCommodities.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#C9A227] shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-xl bg-[#FFFFFF] border border-[#0B1F3A]/10 p-5">
                        <p className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A]/65 mb-3">
                          Typical Readiness Checks
                        </p>
                        <ul className="space-y-2 text-sm text-[#0B1F3A]/85">
                          {activeCategory.readinessChecks.map((check) => (
                            <li key={check} className="flex items-start gap-2">
                              <CheckCircle2 className="h-4 w-4 text-[#0B1F3A] shrink-0 mt-0.5" />
                              <span>{check}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-xl bg-[#FFFFFF] border border-[#0B1F3A]/10 p-5 flex flex-col justify-between">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A]/65 mb-3">
                            Target Market Focus
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {activeCategory.buyerRegions.map((hub) => (
                              <span
                                key={hub}
                                className="rounded-md border border-[#0B1F3A]/15 bg-[#F7F3E9] px-3 py-1 text-xs font-medium text-[#0B1F3A]"
                              >
                                {hub}
                              </span>
                            ))}
                          </div>
                        </div>
                        <p className="text-[11px] text-[#0B1F3A]/65 mt-4 pt-3 border-t border-[#0B1F3A]/10">
                          Illustrative preview only — not active supplier inventory, pricing, or live listings.
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        {/* ============================================================
            3. HOW INTROYAL WORKS
           ============================================================ */}
        <section className="bg-[#F7F3E9] py-18 sm:py-22 border-y border-[#0B1F3A]/10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0B1F3A]/75">
                How INTROYAL Works
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-2">
                Three Structured Steps to Become Trade-Ready
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {HOW_IT_WORKS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl border border-[#0B1F3A]/15 border-t-2 border-t-[#C9A227] bg-[#FFFFFF] p-7 space-y-3"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B1F3A] font-heading text-xs font-bold text-[#C9A227]">
                    {item.step}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-[#0B1F3A]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#0B1F3A]/75 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col items-center gap-3 text-center">
              <button
                type="button"
                onClick={() => openInquiry("Start Trade Readiness Onboarding")}
                className="rounded-lg bg-[#0B1F3A] px-7 py-3.5 text-sm font-semibold text-[#FFFFFF] hover:bg-[#0B1F3A]/90 transition-colors cursor-pointer"
              >
                Register Interest for Trade Readiness
              </button>
              <p className="text-xs text-[#0B1F3A]/70">
                A Trade Passport does not guarantee orders or business.
              </p>
            </div>
          </div>
        </section>

        {/* ============================================================
            4. BUYER & SELLER JOURNEYS (STEP 5 — DEDICATED TRACKS)
           ============================================================ */}
        <section id="trade-journeys" className="bg-[#FFFFFF] py-18 sm:py-22 scroll-mt-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0B1F3A]/75">
                Buyer &amp; Seller Journeys
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-2">
                Clear Entry Points for Every Trade Role
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Business trade journeys"
              className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 mb-6"
            >
              {TRADE_JOURNEYS.map((journey) => {
                const active = activeJourneyKey === journey.key;
                return (
                  <button
                    key={journey.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveJourneyKey(journey.key)}
                    className={`flex items-center justify-center min-h-[44px] rounded-lg border px-3.5 py-2.5 text-xs sm:text-sm font-medium leading-snug transition-colors cursor-pointer text-center ${
                      active
                        ? "border-[#0B1F3A] bg-[#0B1F3A] text-[#FFFFFF]"
                        : "border-[#0B1F3A]/15 bg-[#F7F3E9] text-[#0B1F3A] hover:border-[#0B1F3A]"
                    }`}
                  >
                    {journey.title}
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl border border-[#0B1F3A]/15 bg-[#F7F3E9] p-6 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0B1F3A]/70">
                    {activeJourney.audience}
                  </p>
                  <h3 className="font-heading text-2xl font-bold text-[#0B1F3A] mt-1">
                    {activeJourney.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#0B1F3A]/80 mt-2 leading-relaxed">
                    {activeJourney.summary}
                  </p>
                </div>

                <ol className="space-y-3">
                  {activeJourney.steps.map((stepText, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 rounded-xl bg-[#FFFFFF] border border-[#0B1F3A]/10 p-4 text-sm text-[#0B1F3A]"
                    >
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#0B1F3A] font-heading text-xs font-bold text-[#C9A227] shrink-0">
                        {index + 1}
                      </span>
                      <span className="leading-relaxed">{stepText}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="lg:col-span-4 rounded-xl bg-[#0B1F3A] text-[#FFFFFF] p-6 sm:p-7 space-y-5 border border-[#C9A227]/35">
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#C9A227]">
                    Next Action
                  </p>
                  <h4 className="font-heading text-lg font-bold">
                    {activeJourney.ctaLabel}
                  </h4>
                  <p className="text-xs text-[#FFFFFF]/75 leading-relaxed">
                    {activeJourney.statusNote}. Submit an enquiry preview or contact our desk directly.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => openInquiry(activeJourney.title)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#FFFFFF] px-5 py-3 text-sm font-semibold text-[#0B1F3A] hover:bg-[#F7F3E9] transition-colors cursor-pointer"
                >
                  {activeJourney.ctaLabel}
                  <ArrowRight className="h-4 w-4 text-[#0B1F3A]" />
                </button>

                <p className="text-[11px] text-[#FFFFFF]/70 border-t border-[#FFFFFF]/15 pt-3">
                  Automated portal onboarding is pending backend deployment.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            5. FLAGSHIP PRODUCT: TRADE PASSPORT™ (DEDICATED SECTION)
           ============================================================ */}
        <section
          id="trade-passport"
          className="bg-[#F7F3E9] py-18 sm:py-22 border-y border-[#0B1F3A]/10 scroll-mt-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5 lg:pt-4 space-y-6">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#0B1F3A]/75">
                      Flagship Product
                    </p>
                    <span className="rounded-md bg-[#0B1F3A] px-2.5 py-0.5 text-[11px] font-semibold text-[#C9A227]">
                      In Development
                    </span>
                  </div>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                    Trade Passport™
                  </h2>
                  <p className="text-base text-[#0B1F3A]/80 leading-relaxed">
                    A digital business identity showing how ready a business is to trade.
                  </p>
                </div>

                <ul className="space-y-3 border-y border-[#0B1F3A]/15 py-5">
                  {TRADE_PASSPORT_CAPABILITIES.map((cap) => (
                    <li key={cap} className="flex items-center gap-3 text-sm font-medium text-[#0B1F3A]">
                      <ShieldCheck className="h-4 w-4 text-[#C9A227] shrink-0" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                <div className="rounded-lg bg-[#FFFFFF] border border-[#0B1F3A]/15 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-1 text-[11px] font-semibold text-[#0B1F3A]">
                  {ONBOARDING_STEPS.map((step, index) => (
                    <React.Fragment key={step}>
                      <span>{step}</span>
                      {index < ONBOARDING_STEPS.length - 1 && (
                        <span className="text-[#C9A227]" aria-hidden="true">
                          →
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                <p className="text-xs text-[#0B1F3A]/70 leading-relaxed">
                  Transparency notice: A Trade Passport does not guarantee orders or business. Sample profiles shown are illustrative demonstrations only.
                </p>
              </div>

              <div className="lg:col-span-7">
                <TradePassportWidget onOpenInquiry={openInquiry} />
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            6. WHY INTROYAL & TRADE INTELLIGENCE SERVICES
           ============================================================ */}
        <section id="what-we-do" className="bg-[#FFFFFF] py-18 sm:py-22 scroll-mt-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-16">
            <div>
              <div className="max-w-2xl mb-10">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#0B1F3A]/75">
                  Why INTROYAL
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-2">
                  The Problem We Solve
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {PROBLEMS_WE_SOLVE.map((prob) => (
                  <div
                    key={prob.num}
                    className="rounded-xl border border-[#0B1F3A]/10 border-t-2 border-t-[#C9A227] bg-[#F7F3E9] p-6"
                  >
                    <span className="font-heading text-sm font-bold text-[#0B1F3A]">
                      {prob.num}
                    </span>
                    <h3 className="font-heading text-base font-bold text-[#0B1F3A] mt-2 leading-snug">
                      {prob.title}
                    </h3>
                    <p className="text-sm text-[#0B1F3A]/75 mt-2 leading-relaxed">
                      {prob.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-14 border-t border-[#0B1F3A]/10">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#0B1F3A]/75">
                    Trade Intelligence &amp; Services
                  </p>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0B1F3A] mt-2">
                    What We Do
                  </h2>
                </div>
                <Link
                  href="/about"
                  className="text-sm font-semibold text-[#0B1F3A] hover:underline decoration-[#C9A227] underline-offset-4 transition-colors"
                >
                  Company Profile, Vision &amp; Brand Family →
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {WHAT_WE_DO.map((item, idx) => {
                  const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                  return (
                    <div
                      key={item.key}
                      className="rounded-xl border border-[#0B1F3A]/15 bg-[#FFFFFF] p-7 hover:border-[#C9A227] transition-colors"
                    >
                      <Icon className="h-5 w-5 text-[#C9A227] mb-4" />
                      <h3 className="font-heading text-lg font-bold text-[#0B1F3A]">{item.key}</h3>
                      <p className="text-sm text-[#0B1F3A]/75 mt-2 leading-relaxed">{item.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            7. GLOBAL TRADE JOURNEY: KERALA → INDIA → GCC → GLOBAL
           ============================================================ */}
        <section className="bg-[#F7F3E9] py-18 sm:py-22 border-y border-[#0B1F3A]/10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <CorridorMapSvg />
              </div>

              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#0B1F3A]/75">
                  Our Global Trade Journey
                </p>
                <h2 className="font-heading text-2xl font-bold text-[#0B1F3A] mt-2 mb-6">
                  Kerala → India → GCC → Global
                </h2>
                <div className="divide-y divide-[#0B1F3A]/15 border-y border-[#0B1F3A]/15">
                  {JOURNEY_STAGES.map((stage) => (
                    <div key={stage.step} className="py-3.5 flex items-start gap-4">
                      <span className="font-heading text-xs font-bold text-[#0B1F3A] pt-0.5 shrink-0">
                        {stage.step}
                      </span>
                      <div>
                        <p className="font-heading text-sm font-bold text-[#0B1F3A]">
                          {stage.place}{" "}
                          <span className="font-sans font-normal text-[#0B1F3A]/70">
                            · {stage.role}
                          </span>
                        </p>
                        <p className="text-xs text-[#0B1F3A]/75 mt-1 leading-relaxed">
                          {stage.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            8. CONTACT & BUSINESS ENQUIRY CTA
           ============================================================ */}
        <section id="get-ready" className="bg-[#FFFFFF] py-18 sm:py-22">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl bg-[#0B1F3A] px-8 py-12 sm:px-12 sm:py-14 text-[#FFFFFF] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[#C9A227]/35">
              <div className="lg:col-span-7 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#C9A227]">
                  Business Enquiry &amp; Direct Desk
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#FFFFFF]">
                  {INTROYAL_CONTACT.signature}
                </h2>
                <p className="text-sm sm:text-base text-[#FFFFFF]/80 leading-relaxed">
                  We connect businesses with honesty, clear information, and relevant opportunities—from Kerala to the world.
                </p>

                <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-xs sm:text-sm text-[#FFFFFF]/85">
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#C9A227]" />
                    {INTROYAL_CONTACT.address}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Phone className="h-4 w-4 text-[#C9A227]" />
                    {INTROYAL_CONTACT.phone}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Mail className="h-4 w-4 text-[#C9A227]" />
                    {INTROYAL_CONTACT.email}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row lg:items-end justify-end gap-4">
                <button
                  type="button"
                  onClick={() => openInquiry("B2B Trade Enquiry")}
                  className="rounded-lg bg-[#FFFFFF] px-7 py-3.5 text-sm font-semibold text-[#0B1F3A] hover:bg-[#F7F3E9] transition-colors cursor-pointer"
                >
                  Start Business Enquiry
                </button>
                <Link
                  href="/terms"
                  className="inline-flex items-center justify-center px-2 py-3 text-sm font-medium text-[#FFFFFF]/85 hover:text-[#C9A227] transition-colors"
                >
                  Terms &amp; Conditions →
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />

      <ReadinessInquiryModal
        open={inquiryOpen}
        initialTopic={inquiryTopic}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}
