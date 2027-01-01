"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Clock, MapPin, ShieldCheck } from "lucide-react";

interface PassportProfile {
  key: string;
  label: string;
  entityName: string;
  origin: string;
  targetCorridor: string;
  score: number;
  sampleStatus: string;
  readinessChecklist: Array<{ item: string; done: boolean }>;
  gapGuidance: string;
}

const SAMPLE_PROFILES: PassportProfile[] = [
  {
    key: "manufacturer",
    label: "Manufacturer",
    entityName: "Sample Manufacturer · Spices & Agro",
    origin: "Kerala, India",
    targetCorridor: "Kerala → UAE & Saudi Arabia",
    score: 86,
    sampleStatus: "Sample Status: KYC, IEC & Factory Profile",
    readinessChecklist: [
      { item: "IEC, GST & Business Identity", done: true },
      { item: "APEDA / FSSAI Export Licensing", done: true },
      { item: "GCC Bilingual Packaging Specs", done: true },
      { item: "Lab Moisture & CoA Batch Report", done: false },
    ],
    gapGuidance: "Upload latest batch CoA report to reach 95+ Trade Readiness.",
  },
  {
    key: "msme",
    label: "Private Label",
    entityName: "Sample Brand · Private Label FMCG",
    origin: "Kerala, India",
    targetCorridor: "India → GCC Retail",
    score: 74,
    sampleStatus: "Sample Status: Profile Active · Compliance Review",
    readinessChecklist: [
      { item: "Company Incorporation & Tax ID", done: true },
      { item: "Product Spec & MOQ Matrix", done: true },
      { item: "Arabic / English Label Compliance", done: false },
      { item: "GS1 Barcodes & Shelf-Life Testing", done: false },
    ],
    gapGuidance: "Complete bilingual label check before buyer introductions.",
  },
  {
    key: "importer",
    label: "GCC Buyer",
    entityName: "Sample Importer · GCC Trade Partner",
    origin: "Dubai, UAE",
    targetCorridor: "GCC ↔ Kerala & India",
    score: 92,
    sampleStatus: "Sample Status: Trade License & Import Mandate",
    readinessChecklist: [
      { item: "UAE Commercial Trade License", done: true },
      { item: "Active Product Demand Briefs", done: true },
      { item: "Port & Incoterms (FOB / CIF)", done: true },
      { item: "Bank Reference & Settlement Terms", done: true },
    ],
    gapGuidance: "Ready for curated matching with trade-ready Indian exporters.",
  },
];

interface TradePassportWidgetProps {
  onOpenInquiry?: (topic: string) => void;
}

export function TradePassportWidget({ onOpenInquiry }: TradePassportWidgetProps) {
  const [selectedKey, setSelectedKey] = useState<string>("manufacturer");
  const active = SAMPLE_PROFILES.find((p) => p.key === selectedKey) || SAMPLE_PROFILES[0];
  const completedCount = active.readinessChecklist.filter((row) => row.done).length;

  return (
    <div className="rounded-2xl bg-[#FFFFFF] text-[#0B1F3A] border border-[#C9A227]/40 border-t-4 border-t-[#C9A227] shadow-lg p-5 sm:p-6">
      {/* Header & Role Tabs */}
      <div className="space-y-3 pb-4 border-b border-[#0B1F3A]/10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#0B1F3A]">
              Trade Passport™
            </p>
            <span className="rounded-md bg-[#F7F3E9] border border-[#0B1F3A]/15 px-2 py-0.5 text-[11px] font-semibold text-[#0B1F3A]">
              Sample Preview
            </span>
          </div>
          <span className="text-[11px] font-medium text-[#0B1F3A]/60">
            In Development
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Sample Trade Passport profiles"
          className="grid grid-cols-3 gap-1 rounded-lg bg-[#F7F3E9] p-1 border border-[#0B1F3A]/10"
        >
          {SAMPLE_PROFILES.map((prof) => {
            const isActive = selectedKey === prof.key;
            return (
              <button
                key={prof.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedKey(prof.key)}
                className={`flex items-center justify-center rounded-md px-2 py-1.5 text-xs font-semibold transition-colors cursor-pointer truncate ${
                  isActive
                    ? "bg-[#0B1F3A] text-[#FFFFFF]"
                    : "text-[#0B1F3A]/75 hover:text-[#0B1F3A]"
                }`}
              >
                {prof.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Compact Business Identity & Readiness Score Panel */}
      <div className="mt-4 rounded-xl bg-[#F7F3E9] border border-[#0B1F3A]/10 p-4 flex flex-col justify-between min-h-[172px] sm:min-h-[146px]">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <h3 className="font-heading text-base font-bold text-[#0B1F3A] leading-snug">
              {active.entityName}
            </h3>
            <p className="flex items-center gap-1.5 text-xs text-[#0B1F3A]/75">
              <MapPin className="h-3.5 w-3.5 text-[#0B1F3A]/60 shrink-0" />
              <span>
                {active.origin} · {active.targetCorridor}
              </span>
            </p>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#0B1F3A]/80 pt-0.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[#C9A227] shrink-0" />
              <span>{active.sampleStatus}</span>
            </p>
          </div>

          <div className="rounded-lg bg-[#FFFFFF] border border-[#0B1F3A]/15 px-3 py-2 text-right shrink-0">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#0B1F3A]/65 block">
              Score
            </span>
            <span className="font-heading text-2xl font-extrabold text-[#0B1F3A] tabular-nums leading-none">
              {active.score}
            </span>
            <span className="text-[11px] font-semibold text-[#0B1F3A]/60"> /100</span>
          </div>
        </div>

        <div className="mt-3 pt-2.5 border-t border-[#0B1F3A]/10">
          <div className="flex items-center justify-between text-[11px] mb-1.5">
            <span className="font-medium text-[#0B1F3A]/75">Readiness Progress</span>
            <span className="font-semibold text-[#0B1F3A] tabular-nums">
              {completedCount} of {active.readinessChecklist.length} checks · {active.score}%
            </span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={active.score}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Sample readiness score"
            className="h-1.5 w-full rounded-full bg-[#FFFFFF] border border-[#0B1F3A]/10 overflow-hidden"
          >
            <div
              className="h-full rounded-full bg-[#C9A227] transition-[width] duration-300"
              style={{ width: `${active.score}%` }}
            />
          </div>
        </div>
      </div>

      {/* Verification Checklist Rows */}
      <ul className="mt-3.5 divide-y divide-[#0B1F3A]/10 border-y border-[#0B1F3A]/10">
        {active.readinessChecklist.map((row, idx) => (
          <li key={idx} className="flex items-center justify-between gap-3 py-2 min-h-[38px]">
            <div className="flex items-center gap-2 min-w-0">
              {row.done ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-[#0B1F3A] shrink-0" />
              ) : (
                <Clock className="h-3.5 w-3.5 text-[#C9A227] shrink-0" />
              )}
              <span
                className={`text-xs leading-snug ${
                  row.done ? "font-medium text-[#0B1F3A]" : "font-normal text-[#0B1F3A]/75"
                }`}
              >
                {row.item}
              </span>
            </div>

            <span
              className={`rounded px-2 py-0.5 text-[10px] shrink-0 ${
                row.done
                  ? "bg-[#F7F3E9] border border-[#C9A227]/60 font-semibold text-[#0B1F3A]"
                  : "bg-[#FFFFFF] border border-[#0B1F3A]/15 font-medium text-[#0B1F3A]/65"
              }`}
            >
              {row.done ? "Complete" : "Pending"}
            </span>
          </li>
        ))}
      </ul>

      {/* Gap Guidance + CTA Footer */}
      <div className="mt-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-[11px] text-[#0B1F3A]/75 leading-relaxed min-h-[32px] flex items-center">
          <span>
            <strong className="font-semibold text-[#0B1F3A]">Next:</strong> {active.gapGuidance}
          </span>
        </p>
        {onOpenInquiry && (
          <button
            type="button"
            onClick={() => onOpenInquiry(`Trade Passport™ Early Access (${active.label})`)}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-1.5 rounded-lg bg-[#0B1F3A] px-3.5 py-2 text-xs font-semibold text-[#FFFFFF] hover:bg-[#0B1F3A]/90 transition-colors cursor-pointer shrink-0"
          >
            Request Early Access
            <ArrowRight className="h-3.5 w-3.5 text-[#C9A227]" />
          </button>
        )}
      </div>
    </div>
  );
}
