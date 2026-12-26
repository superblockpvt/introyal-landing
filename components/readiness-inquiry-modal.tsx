"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, X } from "lucide-react";
import { INTROYAL_CONTACT } from "@/lib/introyal-data";

interface ReadinessInquiryModalProps {
  open: boolean;
  initialTopic?: string;
  onClose: () => void;
}

export function ReadinessInquiryModal({
  open,
  initialTopic = "Trade Readiness Assessment",
  onClose,
}: ReadinessInquiryModalProps) {
  const [companyName, setCompanyName] = useState("");
  const [contactName, setContactName] = useState("");
  const [phoneOrEmail, setPhoneOrEmail] = useState("");
  const [businessRole, setBusinessRole] = useState("Manufacturer / Exporter");
  const [targetCorridor, setTargetCorridor] = useState("Kerala / India → GCC");
  const [notes, setNotes] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(true);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !phoneOrEmail.trim() || !acceptedTerms) return;
    const refId = `INTR-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refId);
  };

  const handleResetAndClose = () => {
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
        <div className="bg-[#0B1F3A] px-6 py-4 text-[#FFFFFF] flex items-start justify-between gap-4 border-b border-[#C9A227]/35">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#C9A227]">
              INTROYAL B2B Onboarding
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

        {submittedRef ? (
          <div className="p-6 space-y-4">
            <div className="flex items-start gap-3 rounded-xl border border-[#C9A227] bg-[#F7F3E9] p-4">
              <CheckCircle2 className="h-6 w-6 text-[#0B1F3A] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-heading text-sm font-bold text-[#0B1F3A]">
                  Enquiry Preview Prepared ({submittedRef})
                </p>
                <p className="text-xs text-[#0B1F3A]/80 leading-relaxed">
                  Thank you, <strong>{contactName || companyName}</strong>. Automated online submission is currently pending backend integration.
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-[#F7F3E9] border border-[#0B1F3A]/15 p-4 text-xs text-[#0B1F3A]/80 space-y-1.5">
              <p className="font-semibold text-[#0B1F3A]">Direct Contact for Immediate Assistance</p>
              <p>Selected focus: {businessRole} · {targetCorridor}</p>
              <p>
                Please reach our team directly at <strong>{INTROYAL_CONTACT.email}</strong> or{" "}
                <strong>{INTROYAL_CONTACT.phone}</strong>.
              </p>
              <p className="text-[11px] text-[#0B1F3A]/65 pt-1">
                Transparency note: A Trade Passport does not guarantee buyers, orders, or commercial business.
              </p>
            </div>

            <button
              type="button"
              onClick={handleResetAndClose}
              className="w-full rounded-lg bg-[#0B1F3A] py-2.5 text-sm font-semibold text-[#FFFFFF] hover:bg-[#0B1F3A]/90 cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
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
                  className="w-full rounded-lg border border-[#0B1F3A]/20 px-3 py-2 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="inquiry-contact" className="text-xs font-semibold text-[#0B1F3A]">
                  Contact Person
                </label>
                <input
                  id="inquiry-contact"
                  name="contactName"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded-lg border border-[#0B1F3A]/20 px-3 py-2 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1">
                <label htmlFor="inquiry-phone-email" className="text-xs font-semibold text-[#0B1F3A]">
                  Phone / WhatsApp or Email *
                </label>
                <input
                  id="inquiry-phone-email"
                  name="phoneOrEmail"
                  required
                  value={phoneOrEmail}
                  onChange={(e) => setPhoneOrEmail(e.target.value)}
                  placeholder="+91 ... or name@company.com"
                  className="w-full rounded-lg border border-[#0B1F3A]/20 px-3 py-2 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="inquiry-role" className="text-xs font-semibold text-[#0B1F3A]">
                  Business Type
                </label>
                <select
                  id="inquiry-role"
                  name="businessRole"
                  value={businessRole}
                  onChange={(e) => setBusinessRole(e.target.value)}
                  className="w-full rounded-lg border border-[#0B1F3A]/20 bg-[#FFFFFF] px-3 py-2 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
                >
                  <option>Manufacturer / Exporter</option>
                  <option>MSME / Startup</option>
                  <option>Private Label Owner</option>
                  <option>Farmer / FPO / Supplier</option>
                  <option>GCC Importer / Buyer</option>
                  <option>Global Trade Partner</option>
                </select>
              </div>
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
                <option>Private Label Launch (India &amp; GCC)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label htmlFor="inquiry-notes" className="text-xs font-semibold text-[#0B1F3A]">
                Product Category &amp; Readiness Notes
              </label>
              <textarea
                id="inquiry-notes"
                name="notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Key products, certifications held (FSSAI, APEDA, IEC), or target countries..."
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

            <button
              type="submit"
              className="w-full rounded-lg bg-[#0B1F3A] py-3 text-sm font-semibold text-[#FFFFFF] hover:bg-[#0B1F3A]/90 transition-colors cursor-pointer"
            >
              Submit Trade Readiness Request
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
