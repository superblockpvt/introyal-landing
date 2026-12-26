"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Info, ShieldCheck, X } from "lucide-react";
import { INTROYAL_CONTACT } from "@/lib/introyal-data";

interface ReadinessInquiryModalProps {
  open: boolean;
  initialTopic?: string;
  onClose: () => void;
}

const READINESS_OPTIONS = [
  "GST / Company Incorporation",
  "IEC (Importer-Exporter Code)",
  "Product Certifications (FSSAI / APEDA / ISO / GMP)",
  "Export / Bilingual GCC Packaging Specs",
];

export function ReadinessInquiryModal({
  open,
  initialTopic = "Trade Readiness Registration",
  onClose,
}: ReadinessInquiryModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [companyName, setCompanyName] = useState("");
  const [contactName, setContactName] = useState("");
  const [phoneOrEmail, setPhoneOrEmail] = useState("");
  const [cityLocation, setCityLocation] = useState("");
  const [businessRole, setBusinessRole] = useState("Manufacturer / Supplier");
  const [targetCorridor, setTargetCorridor] = useState("Kerala / India → GCC");
  const [selectedChecks, setSelectedChecks] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(true);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  if (!open) return null;

  const toggleCheck = (item: string) => {
    setSelectedChecks((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleStep1Next = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !phoneOrEmail.trim()) return;
    setStep(2);
  };

  const handleStep2Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptedTerms) return;
    const refId = `INTR-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refId);
    setStep(3);
  };

  const handleResetAndClose = () => {
    setStep(1);
    setSubmittedRef(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/75 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="introyal-inquiry-title"
    >
      <div className="relative w-full max-w-lg rounded-2xl border border-[#0B1F3A]/15 bg-[#FFFFFF] shadow-2xl overflow-hidden">
        {/* Top Navy Header */}
        <div className="bg-[#0B1F3A] px-6 py-4 text-[#FFFFFF] border-b border-[#C9A227]/35 space-y-3">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#C9A227]">
                INTROYAL Business Onboarding · Step {step} of 3
              </p>
              <h2 id="introyal-inquiry-title" className="font-heading text-lg font-bold mt-0.5">
                {initialTopic}
              </h2>
            </div>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="rounded-lg p-1.5 text-[#FFFFFF]/75 hover:bg-[#FFFFFF]/10 hover:text-[#FFFFFF] cursor-pointer"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* 3-Step Indicator (Udaan-style guided progression) */}
          <div className="grid grid-cols-3 gap-2 pt-1">
            {[
              { n: 1, label: "1. Business Info" },
              { n: 2, label: "2. Role & Readiness" },
              { n: 3, label: "3. Preview Summary" },
            ].map((s) => (
              <div
                key={s.n}
                className={`rounded-md px-2.5 py-1.5 text-[11px] font-semibold text-center border ${
                  step === s.n
                    ? "bg-[#C9A227] text-[#0B1F3A] border-[#C9A227]"
                    : step > s.n
                    ? "bg-[#FFFFFF]/15 text-[#FFFFFF] border-[#FFFFFF]/25"
                    : "bg-[#FFFFFF]/5 text-[#FFFFFF]/60 border-[#FFFFFF]/10"
                }`}
              >
                {s.label}
              </div>
            ))}
          </div>
        </div>

        {/* STEP 1: Business & Contact */}
        {step === 1 && (
          <form onSubmit={handleStep1Next} className="p-6 space-y-4">
            <div className="space-y-1">
              <label htmlFor="inquiry-company" className="text-xs font-semibold text-[#0B1F3A]">
                Business / Company Name *
              </label>
              <input
                id="inquiry-company"
                name="companyName"
                required
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g. Malabar Agro Exports Pvt Ltd"
                className="w-full rounded-lg border border-[#0B1F3A]/20 px-3 py-2.5 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1">
                <label htmlFor="inquiry-contact" className="text-xs font-semibold text-[#0B1F3A]">
                  Authorized Contact Person
                </label>
                <input
                  id="inquiry-contact"
                  name="contactName"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded-lg border border-[#0B1F3A]/20 px-3 py-2.5 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="inquiry-city" className="text-xs font-semibold text-[#0B1F3A]">
                  City / Country
                </label>
                <input
                  id="inquiry-city"
                  name="cityLocation"
                  value={cityLocation}
                  onChange={(e) => setCityLocation(e.target.value)}
                  placeholder="e.g. Malappuram, Kerala or Dubai"
                  className="w-full rounded-lg border border-[#0B1F3A]/20 px-3 py-2.5 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="inquiry-phone-email" className="text-xs font-semibold text-[#0B1F3A]">
                Mobile Number (for OTP) or Business Email *
              </label>
              <input
                id="inquiry-phone-email"
                name="phoneOrEmail"
                required
                value={phoneOrEmail}
                onChange={(e) => setPhoneOrEmail(e.target.value)}
                placeholder="+91 ... or name@company.com"
                className="w-full rounded-lg border border-[#0B1F3A]/20 px-3 py-2.5 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B1F3A] py-3 text-sm font-semibold text-[#FFFFFF] hover:bg-[#0B1F3A]/90 transition-colors cursor-pointer"
            >
              Continue to Role &amp; Readiness
              <ArrowRight className="h-4 w-4 text-[#C9A227]" />
            </button>
          </form>
        )}

        {/* STEP 2: Role, Corridor & Readiness Checklist */}
        {step === 2 && (
          <form onSubmit={handleStep2Submit} className="p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1">
                <label htmlFor="inquiry-role" className="text-xs font-semibold text-[#0B1F3A]">
                  Business Role
                </label>
                <select
                  id="inquiry-role"
                  name="businessRole"
                  value={businessRole}
                  onChange={(e) => setBusinessRole(e.target.value)}
                  className="w-full rounded-lg border border-[#0B1F3A]/20 bg-[#FFFFFF] px-3 py-2 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
                >
                  <option>Manufacturer / Supplier</option>
                  <option>MSME / Startup</option>
                  <option>Private Label Owner</option>
                  <option>Farmer / Collective</option>
                  <option>Exporter</option>
                  <option>GCC Importer / Buyer</option>
                </select>
              </div>

              <div className="space-y-1">
                <label htmlFor="inquiry-corridor" className="text-xs font-semibold text-[#0B1F3A]">
                  Target Trade Corridor
                </label>
                <select
                  id="inquiry-corridor"
                  name="targetCorridor"
                  value={targetCorridor}
                  onChange={(e) => setTargetCorridor(e.target.value)}
                  className="w-full rounded-lg border border-[#0B1F3A]/20 bg-[#FFFFFF] px-3 py-2 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
                >
                  <option>Kerala / India → GCC</option>
                  <option>India → Global Markets</option>
                  <option>GCC → India Sourcing</option>
                  <option>Private Label Development</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#0B1F3A]">
                Documents &amp; Readiness Currently Held (Self-Reported)
              </p>
              <div className="grid grid-cols-1 gap-2 rounded-xl bg-[#F7F3E9] border border-[#0B1F3A]/10 p-3">
                {READINESS_OPTIONS.map((item) => (
                  <label
                    key={item}
                    className="flex items-center gap-2.5 text-xs text-[#0B1F3A] cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedChecks.includes(item)}
                      onChange={() => toggleCheck(item)}
                      className="h-4 w-4 rounded border-[#0B1F3A]/30 accent-[#0B1F3A]"
                    />
                    <span>{item}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="inquiry-notes" className="text-xs font-semibold text-[#0B1F3A]">
                Product Focus / Notes
              </label>
              <textarea
                id="inquiry-notes"
                name="notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Key categories, target markets, or questions..."
                className="w-full rounded-lg border border-[#0B1F3A]/20 px-3 py-2 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
              />
            </div>

            <label className="flex items-start gap-2.5 text-xs text-[#0B1F3A]/75 cursor-pointer">
              <input
                id="inquiry-terms"
                name="acceptedTerms"
                type="checkbox"
                required
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-[#0B1F3A]/30 accent-[#0B1F3A]"
              />
              <span>
                I represent a B2B entity and accept INTROYAL&apos;s{" "}
                <Link href="/terms" className="font-semibold text-[#0B1F3A] underline" onClick={onClose}>
                  Terms &amp; Conditions
                </Link>
                .
              </span>
            </label>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#0B1F3A]/25 px-4 py-3 text-sm font-medium text-[#0B1F3A] hover:bg-[#F7F3E9] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B1F3A] py-3 text-sm font-semibold text-[#FFFFFF] hover:bg-[#0B1F3A]/90 transition-colors cursor-pointer"
              >
                Complete Preview Registration
                <ArrowRight className="h-4 w-4 text-[#C9A227]" />
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: Preview Summary */}
        {step === 3 && submittedRef && (
          <div className="p-6 space-y-4">
            <div className="flex items-start gap-3 rounded-xl border border-[#C9A227] bg-[#F7F3E9] p-4">
              <CheckCircle2 className="h-6 w-6 text-[#0B1F3A] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-heading text-sm font-bold text-[#0B1F3A]">
                  Registration Preview Prepared ({submittedRef})
                </p>
                <p className="text-xs text-[#0B1F3A]/80 leading-relaxed">
                  Thank you, <strong>{contactName || companyName}</strong>. Automated OTP verification and portal persistence are currently pending backend integration.
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-[#FFFFFF] border border-[#0B1F3A]/15 p-4 text-xs text-[#0B1F3A]/85 space-y-2">
              <div className="flex items-center justify-between border-b border-[#0B1F3A]/10 pb-2">
                <span className="font-semibold text-[#0B1F3A]">Self-Reported Readiness Summary</span>
                <span className="font-semibold text-[#0B1F3A]">
                  {selectedChecks.length} / {READINESS_OPTIONS.length} items noted
                </span>
              </div>
              <p>
                <strong>Business:</strong> {companyName}
                {cityLocation ? ` (${cityLocation})` : ""}
              </p>
              <p>
                <strong>Role &amp; Corridor:</strong> {businessRole} · {targetCorridor}
              </p>
              <div className="flex items-start gap-2 pt-1 text-[#0B1F3A]/75">
                <Info className="h-4 w-4 text-[#C9A227] shrink-0 mt-0.5" />
                <p>
                  To proceed immediately, email <strong>{INTROYAL_CONTACT.email}</strong> or call{" "}
                  <strong>{INTROYAL_CONTACT.phone}</strong>.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-[#0B1F3A]/65">
              <ShieldCheck className="h-3.5 w-3.5 text-[#C9A227] shrink-0" />
              <span>
                Transparency note: A Trade Passport does not guarantee buyers, orders, or commercial business.
              </span>
            </div>

            <button
              type="button"
              onClick={handleResetAndClose}
              className="w-full rounded-lg bg-[#0B1F3A] py-2.5 text-sm font-semibold text-[#FFFFFF] hover:bg-[#0B1F3A]/90 cursor-pointer"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
