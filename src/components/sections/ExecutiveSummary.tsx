"use client";

import React from "react";

interface ExecutiveSummaryProps {
  onStart: () => void;
}

export default function ExecutiveSummary({ onStart }: ExecutiveSummaryProps) {
  const impacts = [
    { value: "-60%", label: "Procurement cycle time", color: "from-amber-500/20 to-brand-gold/10", border: "border-brand-gold/30" },
    { value: "-67%", label: "Vendor onboarding time", color: "from-amber-500/20 to-brand-gold/10", border: "border-brand-gold/30" },
    { value: "+83%", label: "Lead → deal conversion", color: "from-emerald-500/20 to-teal-500/10", border: "border-emerald-500/30" },
    { value: "-56%", label: "Maintenance repair time", color: "from-amber-500/20 to-brand-gold/10", border: "border-brand-gold/30" },
    { value: "-50%", label: "Month-end close duration", color: "from-amber-500/20 to-brand-gold/10", border: "border-brand-gold/30" },
    { value: "-65%", label: "Time on routine tasks", color: "from-amber-500/20 to-brand-gold/10", border: "border-brand-gold/30" },
  ];

  return (
    <div className="space-y-12">
      {/* Hero / Cover Panel */}
      <div className="relative overflow-hidden rounded-2xl border border-brand-gold/20 bg-gradient-to-br from-brand-slate to-brand-navy-dark p-8 md:p-12 gold-pulse-glow">
        <div className="absolute right-0 top-0 h-64 w-64 bg-radial from-brand-gold/10 to-transparent blur-3xl" />
        
        <div className="relative z-10 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-brand-gold/30 bg-brand-gold/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-gold-light">
              Strategic Proposal
            </span>
            <span className="rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-red-400">
              Confidential — Board Level
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl">
              <span className="block text-white">UDC Qatar</span>
              <span className="text-gold-gradient block mt-1">AI Automation & Document Hub</span>
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl font-light">
              Enterprise-wide AI automation, Retrieval-Augmented Generation (RAG) and document intelligence.
            </p>
          </div>

          <div className="h-px bg-gradient-to-r from-brand-gold/30 via-transparent to-transparent" />

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 pt-4">
            <div className="space-y-1 border-l-2 border-brand-gold/40 pl-3">
              <p className="text-xs uppercase tracking-wider text-slate-400">Prepared For</p>
              <p className="font-semibold text-slate-200">Office of the CEO</p>
            </div>
            <div className="space-y-1 border-l-2 border-brand-gold/40 pl-3">
              <p className="text-xs uppercase tracking-wider text-slate-400">Scope Horizon</p>
              <p className="font-semibold text-slate-200">24 Months / 7 Phases</p>
            </div>
            <div className="space-y-1 border-l-2 border-brand-gold/40 pl-3">
              <p className="text-xs uppercase tracking-wider text-slate-400">Investment Range</p>
              <p className="font-semibold text-brand-gold-light">QAR 18 – 32 M</p>
            </div>
            <div className="space-y-1 border-l-2 border-brand-gold/40 pl-3">
              <p className="text-xs uppercase tracking-wider text-slate-400">Date of Proposal</p>
              <p className="font-semibold text-slate-200">May 2026</p>
            </div>
          </div>

          <div className="flex pt-4">
            <button
              onClick={onStart}
              className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-brand-gold-dark to-brand-gold px-6 py-3 font-semibold text-brand-navy-dark shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              Enter Interactive Hub
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Executive Summary */}
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <h2 className="text-2xl font-bold text-white border-b border-slate-800 pb-2">Executive Summary</h2>
          <div className="space-y-4 text-slate-300 leading-relaxed font-light">
            <p>
              UDC works across ten business areas — including procurement, supplier onboarding, leasing, facilities, projects, finance, HR, employee performance, investor relations, and marketing. Each area handles many documents, decisions, and daily tasks. Today, this knowledge is spread out across emails, ERP systems, scanned PDFs, and the heads of individual staff members.
            </p>
            <p>
              This proposal lays out a two-year plan to build one central <strong className="text-brand-gold-light font-medium">Document & Data Hub</strong>, plus a set of AI chatbots and agents that use Retrieval-Augmented Generation (RAG). RAG simply means the AI looks up real UDC documents before it answers, so its replies are based on facts — not guesses.
            </p>
            <p>
              The AI will help staff draft RFPs, summarise contracts, sort maintenance requests, check invoices, guide property buyers, send deadline reminders, and measure how much time AI itself saves the team. Everything is built to follow Qatar's <strong className="text-slate-100 font-medium">PDPL, QFMA, and CRA rules</strong>.
            </p>
          </div>
        </div>

        {/* What We Are Asking For */}
        <div className="rounded-xl border border-brand-gold/20 bg-brand-slate/40 p-6 space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <svg className="h-5 w-5 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Board Approval Request
          </h3>
          <div className="space-y-3 text-sm text-slate-300 font-light">
            <p>
              A 24-month programme costing <strong className="text-brand-gold-light font-medium">QAR 18 – 32 M</strong>, split into seven phases.
            </p>
            <p>
              We start with a <strong>3-month discovery phase</strong> and a small procurement pilot.
            </p>
            <p>
              Every phase ends with a <strong>working tool</strong> that UDC can actually use — so value comes step by step, not just at the very end.
            </p>
            <div className="rounded border border-brand-gold/10 bg-brand-navy/60 p-3 text-xs text-slate-400">
              <span className="text-brand-gold font-semibold">Immediate Next Step:</span> Approve a 3-month Phase 1 at a fixed cost of QAR 1.5 – 2 M.
            </div>
          </div>
        </div>
      </div>

      {/* Expected Impact Cards */}
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-white border-b border-slate-800 pb-2">Headline Expected Impact</h2>
          <p className="text-slate-400 text-sm mt-1">Target operational improvements once the AI program is fully deployed.</p>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {impacts.map((item, idx) => (
            <div
              key={idx}
              className={`rounded-xl border ${item.border} bg-gradient-to-b ${item.color} p-5 text-center transition-all duration-300 hover:scale-[1.03] gold-border-glow`}
            >
              <p className="text-3xl font-extrabold text-white md:text-4xl tracking-tight mb-1">
                {item.value}
              </p>
              <p className="text-xs text-slate-300 font-medium leading-tight">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
