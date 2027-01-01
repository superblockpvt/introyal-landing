"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Info } from "lucide-react";
import { IntroyalLogo } from "@/components/introyal-logo";
import { INTROYAL_CONTACT } from "@/lib/introyal-data";
import { ReadinessInquiryModal } from "@/components/readiness-inquiry-modal";

const COUNTRY_CODES = [
  { code: "+91", label: "+91" },
  { code: "+971", label: "+971" },
  { code: "+966", label: "+966" },
  { code: "+974", label: "+974" },
  { code: "+968", label: "+968" },
  { code: "+965", label: "+965" },
];

export default function LoginPage() {
  const [countryCode, setCountryCode] = useState("+91");
  const [mobileNumber, setMobileNumber] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(true);
  const [whatsappUpdates, setWhatsappUpdates] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);

  const isValidMobile = mobileNumber.replace(/\D/g, "").length >= 7;
  const canSubmit = isValidMobile && acceptedTerms;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0B1F3A] flex flex-col">
      {/* Minimal top back link */}
      <div className="mx-auto w-full max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0B1F3A]/65 hover:text-[#0B1F3A] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to INTROYAL
        </Link>
      </div>

      {/* Centered Udaan-style Mobile Login Screen */}
      <main className="flex-1 flex items-start justify-center px-4 pt-12 pb-16 sm:pt-20">
        <div className="w-full max-w-[440px] space-y-7">
          <div>
            <Link href="/" aria-label="INTROYAL Home" className="inline-block">
              <IntroyalLogo variant="on-light" />
            </Link>
          </div>

          {submitted ? (
            <div className="space-y-5">
              <div className="space-y-1.5">
                <h1 className="font-heading text-2xl font-bold text-[#0B1F3A]">
                  OTP Pending Backend Setup
                </h1>
                <p className="text-sm text-[#0B1F3A]/75">
                  Entered mobile: <strong>{countryCode} {mobileNumber}</strong>
                </p>
              </div>

              <div className="rounded-xl border border-[#C9A227] bg-[#F7F3E9] p-4 flex items-start gap-3">
                <Info className="h-5 w-5 text-[#0B1F3A] shrink-0 mt-0.5" />
                <div className="space-y-1.5 text-xs text-[#0B1F3A]/85 leading-relaxed">
                  <p className="font-heading text-sm font-bold text-[#0B1F3A]">
                    Trade Passport™ Portal (In Development)
                  </p>
                  <p>
                    Automated SMS/WhatsApp OTP sign-in is pending backend integration. To register your business profile now, use our guided onboarding or contact{" "}
                    <strong>{INTROYAL_CONTACT.email}</strong> /{" "}
                    <strong>{INTROYAL_CONTACT.phone}</strong>.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => setRegisterOpen(true)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B1F3A] py-3.5 text-sm font-semibold text-[#FFFFFF] hover:bg-[#0B1F3A]/90 transition-colors cursor-pointer"
                >
                  Continue to Business Registration
                  <ArrowRight className="h-4 w-4 text-[#C9A227]" />
                </button>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="w-full rounded-lg border border-[#0B1F3A]/20 py-3 text-sm font-medium text-[#0B1F3A] hover:bg-[#F7F3E9] transition-colors cursor-pointer"
                >
                  Change Mobile Number
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h1 className="font-heading text-[26px] font-bold tracking-tight text-[#0B1F3A]">
                Enter Mobile Number
              </h1>

              {/* Single unified +91 input box matching Udaan auth screen */}
              <div className="flex items-center rounded-lg border border-[#0B1F3A]/25 bg-[#FFFFFF] px-3.5 py-3 focus-within:border-[#0B1F3A] transition-colors">
                <select
                  aria-label="Country code"
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="bg-transparent pr-2 text-base font-medium text-[#0B1F3A] focus:outline-none cursor-pointer"
                >
                  {COUNTRY_CODES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </select>
                <input
                  id="login-mobile"
                  name="mobileNumber"
                  type="tel"
                  inputMode="numeric"
                  required
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                  placeholder="Mobile number"
                  className="w-full bg-transparent pl-2 text-base text-[#0B1F3A] placeholder:text-[#0B1F3A]/40 focus:outline-none"
                />
              </div>

              {/* Clean Checkboxes matching Udaan */}
              <div className="space-y-3 pt-0.5">
                <label className="flex items-center gap-3 text-sm text-[#0B1F3A]/85 cursor-pointer select-none">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={acceptedTerms}
                    onClick={() => setAcceptedTerms((v) => !v)}
                    className={`flex h-5 w-5 items-center justify-center rounded border transition-colors shrink-0 ${
                      acceptedTerms
                        ? "border-[#0B1F3A] bg-[#0B1F3A] text-[#FFFFFF]"
                        : "border-[#0B1F3A]/35 bg-[#FFFFFF]"
                    }`}
                  >
                    {acceptedTerms && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                  </button>
                  <span>
                    I agree to{" "}
                    <Link href="/terms" className="underline text-[#0B1F3A] font-medium">
                      Terms of Use
                    </Link>{" "}
                    &amp;{" "}
                    <Link href="/terms#privacy-confidentiality" className="underline text-[#0B1F3A] font-medium">
                      Privacy Policy
                    </Link>
                  </span>
                </label>

                <label className="flex items-center gap-3 text-sm text-[#0B1F3A]/85 cursor-pointer select-none">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={whatsappUpdates}
                    onClick={() => setWhatsappUpdates((v) => !v)}
                    className={`flex h-5 w-5 items-center justify-center rounded border transition-colors shrink-0 ${
                      whatsappUpdates
                        ? "border-[#0B1F3A] bg-[#0B1F3A] text-[#FFFFFF]"
                        : "border-[#0B1F3A]/35 bg-[#FFFFFF]"
                    }`}
                  >
                    {whatsappUpdates && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                  </button>
                  <span>Send me trade updates &amp; alerts on WhatsApp</span>
                </label>
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  disabled={!canSubmit}
                  className={`w-full rounded-lg py-3.5 text-sm font-semibold transition-colors ${
                    canSubmit
                      ? "bg-[#0B1F3A] text-[#FFFFFF] hover:bg-[#0B1F3A]/90 cursor-pointer"
                      : "bg-[#0B1F3A]/10 text-[#0B1F3A]/35 cursor-not-allowed"
                  }`}
                >
                  Get OTP
                </button>
              </div>
            </form>
          )}
        </div>
      </main>

      <ReadinessInquiryModal
        open={registerOpen}
        initialTopic="Register with INTROYAL"
        onClose={() => setRegisterOpen(false)}
      />
    </div>
  );
}
