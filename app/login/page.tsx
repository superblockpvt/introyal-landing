"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Info, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ReadinessInquiryModal } from "@/components/readiness-inquiry-modal";
import { INTROYAL_CONTACT } from "@/lib/introyal-data";

export default function LoginPage() {
  const [identifier, setIdentifier] = useState("");
  const [businessRole, setBusinessRole] = useState("Manufacturer / Supplier");
  const [submitted, setSubmitted] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3E9] text-[#0B1F3A]">
      <SiteHeader onOpenInquiry={() => setRegisterOpen(true)} />

      <main className="flex-1 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-lg rounded-2xl border border-[#0B1F3A]/15 border-t-4 border-t-[#C9A227] bg-[#FFFFFF] p-7 sm:p-9 shadow-sm space-y-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#0B1F3A]/75">
                  Trade Passport™ Portal
                </p>
                <span className="rounded-md bg-[#0B1F3A] px-2.5 py-0.5 text-[11px] font-semibold text-[#C9A227]">
                  In Development
                </span>
              </div>
              <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                Business Sign In
              </h1>
              <p className="text-sm text-[#0B1F3A]/75 leading-relaxed">
                Access your Trade Passport™ business profile, readiness score, and partner connections.
              </p>
            </div>

            {submitted ? (
              <div className="space-y-5">
                <div className="rounded-xl border border-[#C9A227] bg-[#F7F3E9] p-4 flex items-start gap-3">
                  <Info className="h-5 w-5 text-[#0B1F3A] shrink-0 mt-0.5" />
                  <div className="space-y-1.5 text-sm">
                    <p className="font-heading font-bold text-[#0B1F3A]">
                      Portal Authentication Pending Backend Integration
                    </p>
                    <p className="text-xs text-[#0B1F3A]/80 leading-relaxed">
                      Self-service OTP/portal sign-in for <strong>{identifier}</strong> ({businessRole}) is currently in development as part of our Trade Passport™ rollout.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-[#0B1F3A]/15 bg-[#FFFFFF] p-4 text-xs text-[#0B1F3A]/80 space-y-2">
                  <p className="font-semibold text-[#0B1F3A]">
                    Want to start onboarding now?
                  </p>
                  <p>
                    Use our 3-step Business Registration preview or contact{" "}
                    <strong>{INTROYAL_CONTACT.email}</strong> /{" "}
                    <strong>{INTROYAL_CONTACT.phone}</strong>.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => setRegisterOpen(true)}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B1F3A] px-5 py-3 text-sm font-semibold text-[#FFFFFF] hover:bg-[#0B1F3A]/90 transition-colors cursor-pointer"
                  >
                    Start 3-Step Registration
                    <ArrowRight className="h-4 w-4 text-[#C9A227]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="rounded-lg border border-[#0B1F3A]/25 px-4 py-3 text-sm font-medium text-[#0B1F3A] hover:bg-[#F7F3E9] transition-colors cursor-pointer"
                  >
                    Back
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="login-role" className="text-xs font-semibold text-[#0B1F3A]">
                    Account Role
                  </label>
                  <select
                    id="login-role"
                    name="businessRole"
                    value={businessRole}
                    onChange={(e) => setBusinessRole(e.target.value)}
                    className="w-full rounded-lg border border-[#0B1F3A]/20 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
                  >
                    <option>Manufacturer / Supplier</option>
                    <option>MSME / Exporter</option>
                    <option>Private Label Owner</option>
                    <option>GCC Importer / Buyer</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="login-identifier" className="text-xs font-semibold text-[#0B1F3A]">
                    Registered Mobile Number or Business Email *
                  </label>
                  <input
                    id="login-identifier"
                    name="identifier"
                    type="text"
                    required
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="+91 ... or name@company.com"
                    className="w-full rounded-lg border border-[#0B1F3A]/20 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-[#0B1F3A]/45 focus:border-[#0B1F3A] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B1F3A] px-5 py-3 text-sm font-semibold text-[#FFFFFF] hover:bg-[#0B1F3A]/90 transition-colors cursor-pointer"
                >
                  Continue to Trade Passport™
                  <ArrowRight className="h-4 w-4 text-[#C9A227]" />
                </button>

                <div className="pt-3 border-t border-[#0B1F3A]/10 space-y-2">
                  <div className="flex items-start gap-2.5 text-xs text-[#0B1F3A]/75">
                    <ShieldCheck className="h-4 w-4 text-[#C9A227] shrink-0 mt-0.5" />
                    <p>
                      New to INTROYAL?{" "}
                      <button
                        type="button"
                        onClick={() => setRegisterOpen(true)}
                        className="font-semibold text-[#0B1F3A] underline cursor-pointer"
                      >
                        Start 3-Step Business Registration
                      </button>{" "}
                      or read our{" "}
                      <Link href="/terms" className="font-semibold text-[#0B1F3A] underline">
                        Terms &amp; Conditions
                      </Link>
                      .
                    </p>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>

      <SiteFooter />

      <ReadinessInquiryModal
        open={registerOpen}
        initialTopic="3-Step Business Registration"
        onClose={() => setRegisterOpen(false)}
      />
    </div>
  );
}
