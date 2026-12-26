import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ShieldAlert, Scale, FileText } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { INTROYAL_CONTACT } from "@/lib/introyal-data";

export const metadata: Metadata = {
  title: "Terms & Conditions | INTROYAL Private Limited",
  description:
    "B2B Terms of Use, Trade Passport™ disclaimers, compliance obligations, and governance policies for INTROYAL Private Limited.",
};

const TERMS_SECTIONS = [
  {
    id: "acceptance",
    title: "1. Acceptance & Electronic Agreement",
    body: [
      `These Terms and Conditions ("Terms") constitute a legally binding electronic agreement between you (the registered business entity, sole proprietor, MSME, exporter, importer, or authorized representative, referred to as "User" or "Business Partner") and ${INTROYAL_CONTACT.company} ("INTROYAL", "we", "us", or "our"), having its principal office at ${INTROYAL_CONTACT.address}.`,
      "By accessing www.introyal.com, submitting a trade readiness inquiry, creating a Trade Passport™ profile, or using any INTROYAL trade intelligence tool, project service, or digital platform, you confirm that you have read, understood, and agreed to be bound by these Terms.",
    ],
  },
  {
    id: "b2b-eligibility",
    title: "2. Strictly B2B Commercial Eligibility",
    body: [
      "INTROYAL's infrastructure, trade intelligence services, and partner matching tools are designed exclusively for legitimate Business-to-Business (B2B) commercial trade, export-import readiness, and enterprise development—and are not intended for personal, household, or retail consumer purchases.",
      "You represent and warrant that you are at least 18 years of age, possess legal authority to bind the business entity you represent, and hold valid commercial registrations applicable to your jurisdiction (such as GST, Importer-Exporter Code (IEC), PAN, MSME/Udyam, or equivalent foreign commercial trade licenses in GCC or other countries).",
    ],
  },
  {
    id: "scope-of-services",
    title: "3. Scope of Services & Trade Intelligence",
    body: [
      "INTROYAL operates as a trade technology and trade intelligence infrastructure provider across six core areas: Trade facilitation, Market & Country Intelligence, AI Technology & Automation, Market Expansion Projects, Export Readiness Services, and Private Label / Brand Development.",
      "Unless explicitly executed in a separate signed commercial contract, INTROYAL is neither a party to, nor a guarantor, broker, escrow agent, carrier, customs house agent, or insurer for any direct purchase, sale, supply, payment, or shipment contract entered into between independent buyers and sellers.",
    ],
  },
  {
    id: "trade-passport-terms",
    title: "4. Trade Passport™ Readiness & Scoring (In Development)",
    body: [
      "Trade Passport™ is INTROYAL's flagship digital business identity framework designed to evaluate and display a business's trade readiness—incorporating business and product profiles, verification status, a Trade Readiness Score (0–100), gap-closure guidance, and relevant partner matching.",
      "Portions of Trade Passport™, Brand Builder Network™, and ISBT (International School of Business & Technology) are currently in active development or planned rollout. Features, scoring criteria, and verification workflows may evolve without prior notice as we refine infrastructure reliability.",
    ],
  },
  {
    id: "no-guarantee",
    title: "5. No Guarantee of Buyers, Orders, or Commercial Outcomes",
    body: [
      "Transparency is a core INTROYAL principle. A Trade Passport™ profile, readiness score, market insight, or partner introduction does NOT guarantee export orders, buyer conversions, financing approvals, customs clearance, or commercial revenue.",
      "We help businesses prepare for global trade with factual data, readiness guidance, and relevant introductions. All commercial pricing, credit terms, Incoterms, quality inspections, and contractual obligations remain solely between the transacting counterparties.",
    ],
  },
  {
    id: "user-obligations",
    title: "6. Verification, Accurate Disclosures & Prohibited Conduct",
    body: [
      "You agree to provide truthful, current, and complete information regarding your business registration, product specifications, certifications (such as FSSAI, APEDA, Coir Board, WHO-GMP, ISO), production capacity, and contact details.",
      "You must not misrepresent your business identity, upload forged compliance documents, scrape or reverse-engineer INTROYAL's AI intelligence datasets, bypass platform security controls, or use the platform to trade prohibited, sanctioned, counterfeit, or unlawful goods.",
    ],
  },
  {
    id: "regulatory-compliance",
    title: "7. Export-Import, Tax & Destination Compliance",
    body: [
      "Each exporter, importer, manufacturer, or buyer is independently responsible for complying with all applicable laws in India (including Foreign Trade Policy, DGFT, Customs, FEMA, and GST regulations) as well as destination-country import rules in GCC and global markets (such as bilingual labelling, food safety, shelf-life, and product registration standards).",
      "INTROYAL's readiness checklists and market guidance are informational infrastructure and do not constitute formal legal, customs, or tax advice.",
    ],
  },
  {
    id: "intellectual-property",
    title: "8. Intellectual Property & Brand Assets",
    body: [
      "All trademarks, logos, wordmarks, designs, software, and content—including INTROYAL™, Trade Passport™, Brand Builder Network™, ISBT, our interlinked gold-globe emblem, and tagline 'Every Opportunity Deserves the Right Connection.™'—are the exclusive intellectual property of INTROYAL Private Limited.",
      "You may not copy, modify, stretch, recolour, or commercially redistribute INTROYAL brand marks or proprietary trade intelligence reports without prior written authorization from INTROYAL.",
    ],
  },
  {
    id: "privacy-confidentiality",
    title: "9. Confidentiality & Business Data",
    body: [
      "Information submitted for verification or readiness assessment is used to build your business profile, generate gap-closure guidance, and facilitate relevant B2B matching. Users must treat non-public counterparty pricing, specifications, and contact details obtained through INTROYAL with appropriate commercial confidentiality.",
    ],
  },
  {
    id: "liability",
    title: "10. Limitation of Liability & Disclaimers",
    body: [
      "To the maximum extent permitted by applicable law, INTROYAL provides its website, intelligence insights, and readiness tools on an 'as is' and 'as available' basis. INTROYAL disclaims all implied warranties of merchantability, fitness for a particular purpose, or uninterrupted availability.",
      "In no event shall INTROYAL Private Limited, its directors, employees, or partners be liable for any indirect, incidental, consequential, or lost-profit damages arising from counterparty disputes, delayed shipments, payment defaults between third-party traders, or reliance on market estimates.",
    ],
  },
  {
    id: "governing-law",
    title: "11. Modifications, Governing Law & Jurisdiction",
    body: [
      "INTROYAL may update these Terms from time to time by posting a revised version on this page with an updated effective date. Continued use of our services after updates constitutes acceptance of the revised Terms.",
      "These Terms shall be governed by and construed in accordance with the laws of India. Subject to applicable arbitration or statutory provisions, courts located in Kerala, India shall have exclusive jurisdiction over disputes arising out of or relating to these Terms.",
      `Questions regarding these Terms may be directed to ${INTROYAL_CONTACT.company}, ${INTROYAL_CONTACT.address}, at ${INTROYAL_CONTACT.email} or ${INTROYAL_CONTACT.phone}.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#0B1F3A]">
      <SiteHeader />

      <main className="flex-1">
        {/* Header */}
        <section className="bg-[#0B1F3A] text-[#FFFFFF] py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C9A227]">
                <Scale className="h-3.5 w-3.5" />
                Legal &amp; B2B Governance
              </div>
              <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight">
                Terms &amp; Conditions
              </h1>
              <p className="text-sm sm:text-base text-[#FFFFFF]/80 leading-relaxed">
                Governing B2B commercial use of INTROYAL Private Limited&apos;s website, trade intelligence tools, and Trade Passport™ infrastructure.
              </p>
              <p className="text-xs text-[#FFFFFF]/65">
                Effective Date: December 2026 · Entity: {INTROYAL_CONTACT.company} ({INTROYAL_CONTACT.address})
              </p>
            </div>
          </div>
        </section>

        {/* Transparency Highlight Banner */}
        <section className="bg-[#F7F3E9] border-b border-[#0B1F3A]/10 py-5">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-start gap-3 rounded-xl border border-[#0B1F3A]/15 border-l-4 border-l-[#C9A227] bg-[#FFFFFF] p-4 text-xs sm:text-sm text-[#0B1F3A]/85">
              <ShieldAlert className="h-5 w-5 text-[#C9A227] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#0B1F3A]">Transparency Summary:</strong>{" "}
                INTROYAL is strictly a Business-to-Business (B2B) trade intelligence and readiness platform.{" "}
                <strong className="text-[#0B1F3A]">
                  A Trade Passport™ does not guarantee buyers, export orders, or commercial business
                </strong>
                ; our role is to help businesses verify readiness, close compliance gaps, and connect with relevant counterparties.
              </div>
            </div>
          </div>
        </section>

        {/* Main Legal Content with Sticky TOC */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Sticky Sidebar TOC */}
              <aside className="lg:col-span-4">
                <div className="lg:sticky lg:top-24 rounded-xl border border-[#0B1F3A]/15 bg-[#F7F3E9] p-5 space-y-3">
                  <div className="flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
                    <FileText className="h-4 w-4 text-[#C9A227]" />
                    Contents
                  </div>
                  <nav className="flex flex-col space-y-1">
                    {TERMS_SECTIONS.map((sec) => (
                      <a
                        key={sec.id}
                        href={`#${sec.id}`}
                        className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#0B1F3A]/80 hover:bg-[#FFFFFF] hover:text-[#0B1F3A] transition-colors"
                      >
                        {sec.title}
                      </a>
                    ))}
                  </nav>
                  <div className="pt-3 border-t border-[#0B1F3A]/15 text-xs text-[#0B1F3A]/75 space-y-1">
                    <p className="font-semibold text-[#0B1F3A]">Need Clarification?</p>
                    <p>Email: {INTROYAL_CONTACT.email}</p>
                    <p>Phone: {INTROYAL_CONTACT.phone}</p>
                    <Link
                      href="/about"
                      className="inline-block pt-1 font-semibold text-[#0B1F3A] hover:underline"
                    >
                      Read About INTROYAL →
                    </Link>
                  </div>
                </div>
              </aside>

              {/* Legal Clauses */}
              <div className="lg:col-span-8 space-y-5">
                {TERMS_SECTIONS.map((sec) => (
                  <article
                    key={sec.id}
                    id={sec.id}
                    className="scroll-mt-24 rounded-xl border border-[#0B1F3A]/15 bg-[#FFFFFF] p-6 sm:p-7 space-y-3"
                  >
                    <h2 className="font-heading text-lg sm:text-xl font-bold text-[#0B1F3A]">
                      {sec.title}
                    </h2>
                    <div className="space-y-3 text-sm leading-relaxed text-[#0B1F3A]/80">
                      {sec.body.map((para, idx) => (
                        <p key={idx}>{para}</p>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

