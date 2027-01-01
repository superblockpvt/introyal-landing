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

const COUNTRY_CODES = [
  { code: "+91", label: "+91 (India)" },
  { code: "+971", label: "+971 (UAE)" },
  { code: "+966", label: "+966 (KSA)" },
  { code: "+974", label: "+974 (Qatar)" },
  { code: "+968", label: "+968 (Oman)" },
  { code: "+965", label: "+965 (Kuwait)" },
];

export function ReadinessInquiryModal({
  open,
  initialTopic = "Register with INTROYAL",
  onClose,
}: ReadinessInquiryModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [countryCode, setCountryCode] = useState("+91");
  const [mobileNumber, setMobileNumber] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [pinOrCity, setPinOrCity] = useState("");
  const [businessRole, setBusinessRole] = useState("Manufacturer / Supplier");
  const [taxOrLicenseId, setTaxOrLicenseId] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(true);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  if (!open) return null;

  const handleStep1Next = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mobileNumber.trim()) return;
    setStep(2);
  };

  const handleStep2Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !acceptedTerms) return;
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
      <div className="relative w-full max-w-md rounded-2xl border border-[#0B1F3A]/15 bg-[#FFFFFF] shadow-2xl overflow-hidden">
        {/* Top Navy Header */}
        <div className="bg-[#0B1F3A] px-6 py-4 text-[#FFFFFF] border-b border-[#C9A227]/35 space-y-3">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#C9A227]">
                INTROYAL Business Registration · Step {step} of 3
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

          <div className="grid grid-cols-3 gap-2 pt-1">
            {[
              { n: 1, label: "1. Mobile Number" },
              { n: 2, label: "2. Business & KYC" },
              { n: 3, label: "3. Preview Ready" },
            ].map((s) => (
              <div
                key={s.n}
                className={`rounded-md px-2 py-1.5 text-[11px] font-semibold text-center border ${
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

        {/* STEP 1: Mobile Number (Udaan-exact first step) */}
        {step === 1 && (
          <form onSubmit={handleStep1Next} className="p-6 space-y-5">
            <h3 className="font-heading text-xl font-bold text-[#0B1F3A]">
              Enter Mobile Number
            </h3>

            <div className="flex items-center rounded-lg border border-[#0B1F3A]/25 bg-[#FFFFFF] px-3.5 py-2.5 focus-within:border-[#0B1F3A] transition-colors">
              <select
                aria-label="Country code"
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                className="bg-transparent pr-2 text-sm font-medium text-[#0B1F3A] focus:outline-none cursor-pointer"
              >
                {COUNTRY_CODES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code}
                  </option>
                ))}
              </select>
              <input
                id="inquiry-mobile"
                name="mobileNumber"
                type="tel"
                inputMode="numeric"
                required
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                placeholder="Mobile number"
                className="w-full bg-transparent pl-2 text-sm text-[#0B1F3A] placeholder:text-[#0B1F3A]/40 focus:outline-none"
              />
            </div>

            <label className="flex items-center gap-2.5 text-xs text-[#0B1F3A]/80 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="h-4 w-4 rounded border-[#0B1F3A]/30 accent-[#0B1F3A]"
              />
              <span>
                I agree to{" "}
                <Link href="/terms" onClick={onClose} className="font-semibold text-[#0B1F3A] underline">
                  Terms of Use
                </Link>{" "}
                &amp;{" "}
                <Link
                  href="/terms#privacy-confidentiality"
                  onClick={onClose}
                  className="font-semibold text-[#0B1F3A] underline"
                >
                  Privacy Policy
                </Link>
              </span>
            </label>

            <button
              type="submit"
              disabled={mobileNumber.replace(/\D/g, "").length < 7 || !acceptedTerms}
              className={`w-full inline-flex items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold transition-colors ${
                mobileNumber.replace(/\D/g, "").length >= 7 && acceptedTerms
                  ? "bg-[#0B1F3A] text-[#FFFFFF] hover:bg-[#0B1F3A]/90 cursor-pointer"
                  : "bg-[#0B1F3A]/10 text-[#0B1F3A]/35 cursor-not-allowed"
              }`}
            >
              Get OTP
              <ArrowRight className="h-4 w-4 text-[#C9A227]" />
            </button>

            <p className="text-[11px] text-center text-[#0B1F3A]/65">
              Already registered?{" "}
              <Link href="/login" onClick={onClose} className="font-semibold text-[#0B1F3A] underline">
                Login with mobile number
              </Link>
            </p>
          </form>
        )}

        {/* STEP 2: Business Name, Pin Code & Verification ID */}
        {step === 2 && (
          <form onSubmit={handleStep2Submit} className="p-6 space-y-4">
            <div className="rounded-lg bg-[#F7F3E9] px-3 py-2 text-xs text-[#0B1F3A] flex items-center justify-between">
              <span>
                Mobile: <strong>{countryCode} {mobileNumber}</strong>
              </span>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="font-semibold underline cursor-pointer"
              >
                Change
              </button>
            </div>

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
                placeholder="Enter your registered business name"
                className="w-full rounded-lg border border-[#0B1F3A]/20 px-3 py-2.5 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
              />
            </div>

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
                <label htmlFor="inquiry-pin" className="text-xs font-semibold text-[#0B1F3A]">
                  Pin Code / City
                </label>
                <input
                  id="inquiry-pin"
                  name="pinOrCity"
                  value={pinOrCity}
                  onChange={(e) => setPinOrCity(e.target.value)}
                  placeholder="e.g. 676306, Malappuram"
                  className="w-full rounded-lg border border-[#0B1F3A]/20 px-3 py-2 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="inquiry-gst" className="text-xs font-semibold text-[#0B1F3A]">
                GSTIN / IEC / Trade License (Optional)
              </label>
              <input
                id="inquiry-gst"
                name="taxOrLicenseId"
                value={taxOrLicenseId}
                onChange={(e) => setTaxOrLicenseId(e.target.value)}
                placeholder="For Trade Passport™ readiness verification"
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
                Complete Registration Preview
                <ArrowRight className="h-4 w-4 text-[#C9A227]" />
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: Preview Confirmation */}
        {step === 3 && submittedRef && (
          <div className="p-6 space-y-4">
            <div className="flex items-start gap-3 rounded-xl border border-[#C9A227] bg-[#F7F3E9] p-4">
              <CheckCircle2 className="h-6 w-6 text-[#0B1F3A] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-heading text-sm font-bold text-[#0B1F3A]">
                  Registration Preview Prepared ({submittedRef})
                </p>
                <p className="text-xs text-[#0B1F3A]/80 leading-relaxed">
                  Thank you, <strong>{companyName}</strong>. Automated OTP verification and portal persistence are pending backend integration.
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-[#FFFFFF] border border-[#0B1F3A]/15 p-4 text-xs text-[#0B1F3A]/85 space-y-1.5">
              <p>
                <strong>Mobile:</strong> {countryCode} {mobileNumber}
              </p>
              <p>
                <strong>Role:</strong> {businessRole}
                {pinOrCity ? ` · ${pinOrCity}` : ""}
              </p>
              {taxOrLicenseId && (
                <p>
                  <strong>Registration ID:</strong> {taxOrLicenseId}
                </p>
              )}
              <div className="flex items-start gap-2 pt-2 border-t border-[#0B1F3A]/10 text-[#0B1F3A]/75">
                <Info className="h-4 w-4 text-[#C9A227] shrink-0 mt-0.5" />
                <p>
                  Contact us directly at <strong>{INTROYAL_CONTACT.email}</strong> or{" "}
                  <strong>{INTROYAL_CONTACT.phone}</strong>.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-[#0B1F3A]/65">
              <ShieldCheck className="h-3.5 w-3.5 text-[#C9A227] shrink-0" />
              <span>
                A Trade Passport does not guarantee buyers, orders, or commercial business.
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
