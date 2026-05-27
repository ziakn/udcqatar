"use client";

import React, { useState } from "react";

interface Phase {
  id: number;
  name: string;
  activities: string;
  duration: string;
  months: { start: number; end: number }; // month indices (1 to 24)
  team: string[];
  budgetMin: number; // in QAR Millions
  budgetMax: number; // in QAR Millions
  deliverable: string;
}

export default function Roadmap() {
  const [selectedPhaseId, setSelectedPhaseId] = useState<number>(1);

  const phases: Phase[] = [
    {
      id: 1,
      name: "Discovery & Setup",
      activities: "Data audit, system architectural designs, supplier system integrations proofing, vendor demos.",
      duration: "3 months (Months 1–3)",
      months: { start: 1, end: 3 },
      team: ["CIO (Sponsor)", "Enterprise Architect", "PMO lead"],
      budgetMin: 1.0,
      budgetMax: 2.0,
      deliverable: "System connection audit report, proof-of-concept benchmark report, finalized API specs."
    },
    {
      id: 2,
      name: "Foundation & Core Hub",
      activities: "Build Document Hub data pipelines, configure metadata catalogues, set up vector indexing, deploy first sandbox RAG bot.",
      duration: "4 months (Months 3–6)",
      months: { start: 3, end: 6 },
      team: ["Data Engineer (2)", "AI Infrastructure Specialist", "Cyber Security Officer"],
      budgetMin: 3.0,
      budgetMax: 5.0,
      deliverable: "Live Document & Data Hub platform, secure role-based search engine, basic compliance logger."
    },
    {
      id: 3,
      name: "Procurement Pilot",
      activities: "Develop Procurement Copilot (RFP builder, bid evaluator, contract summarizer), update supplier portal APIs.",
      duration: "6 months (Months 6–11)",
      months: { start: 6, end: 11 },
      team: ["Fullstack Developers (2)", "UX/UI Designer", "Procurement Subject Experts (2)"],
      budgetMin: 5.0,
      budgetMax: 8.0,
      deliverable: "Procurement Copilot Dashboard, live RFP auto-drafting tool, supplier OCR scorecards."
    },
    {
      id: 4,
      name: "Leasing & Facilities",
      activities: "Launch Pearl & Gewan resident inquiry chatbot, configure dynamic rental pricing models, build facilities ticket triage bot.",
      duration: "6 months (Months 10–15)",
      months: { start: 10, end: 15 },
      team: ["CRM/Leasing Developer", "Facilities Operations Specialist", "Conversational AI Engineer"],
      budgetMin: 4.0,
      budgetMax: 7.0,
      deliverable: "Multilingual Whatsapp Leasing Chatbot, maintenance repair dispatch dispatcher, pricing calculator."
    },
    {
      id: 5,
      name: "Finance Automation",
      activities: "Implement invoice OCR parsing, automated ledger coding, three-way PO reconciliation matcher, fraud alert scanners.",
      duration: "6 months (Months 14–19)",
      months: { start: 14, end: 19 },
      team: ["Finance Systems Analyst", "OCR Specialist Developer", "Internal Auditor"],
      budgetMin: 3.0,
      budgetMax: 6.0,
      deliverable: "Automated AP Matching pipeline, ledger posting API, close-days performance trackers."
    },
    {
      id: 6,
      name: "HR & Performance",
      activities: "Deploy HR Q&A onboarding bot, timesheet automated task classification, department time-saved analytics dashboards.",
      duration: "6 months (Months 18–23)",
      months: { start: 18, end: 23 },
      team: ["HRIT Systems Lead", "Data Analyst", "Organizational Change Coordinator"],
      budgetMin: 2.0,
      budgetMax: 4.0,
      deliverable: "Internal HR Knowledge Hub bot, anonymous team-level productivity dashboards."
    },
    {
      id: 7,
      name: "Optimisation & Scale",
      activities: "Model tuning (accuracy improvements), infrastructure scale-out, continuous logging audits, sovereign cloud migrations.",
      duration: "4 months (Months 21–24)",
      months: { start: 21, end: 24 },
      team: ["SRE Platform Engineer", "AI Researcher (Audit)", "CIO Office Representative"],
      budgetMin: 0, // funded within above
      budgetMax: 0, // funded within above
      deliverable: "Model accuracy report, system expansion architecture plan, platform health dashboards."
    }
  ];

  const currentPhase = phases.find(p => p.id === selectedPhaseId) || phases[0];

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-800 pb-4 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">Implementation Roadmap & Budgets</h2>
          <p className="text-sm text-slate-400">7 phased deployments over a 24-month roadmap ensuring incremental value.</p>
        </div>
        <div className="rounded border border-brand-gold/25 bg-brand-gold/5 px-3 py-1.5 text-xs text-brand-gold-light font-semibold">
          Total Investment: QAR 18 – 32 Millions
        </div>
      </div>

      {/* Gantt Chart Grid */}
      <div className="space-y-6">
        <div className="text-xs uppercase font-bold text-slate-500 tracking-wider">24-Month Project Timeline Gantt Chart</div>
        
        <div className="rounded-2xl border border-slate-800 bg-brand-navy-dark/95 p-4 md:p-6 overflow-x-auto">
          <div className="min-w-[650px] space-y-4">
            {/* Timeline months header */}
            <div className="grid grid-cols-25 border-b border-slate-800 pb-2 text-[9px] font-bold text-slate-500 uppercase tracking-widest text-center">
              <div className="col-span-5 text-left pl-2">Program Phase</div>
              {Array.from({ length: 20 }, (_, idx) => (
                <div key={idx} className="col-span-1 border-l border-slate-800/40">
                  M{idx + 1}
                </div>
              ))}
            </div>

            {/* Gantt Rows */}
            <div className="space-y-3.5 pt-2">
              {phases.map((phase) => {
                const isSelected = selectedPhaseId === phase.id;
                // Calculate columns
                // Offset col is start of month + 4 (since label is first 5 columns)
                // Col span is end - start + 1
                const colStart = phase.months.start + 5;
                const colSpan = phase.months.end - phase.months.start + 1;

                return (
                  <div key={phase.id} className="grid grid-cols-25 items-center">
                    {/* Phase Label Button */}
                    <button
                      onClick={() => setSelectedPhaseId(phase.id)}
                      className={`col-span-5 text-left text-xs font-bold truncate pr-2 focus:outline-none cursor-pointer hover:text-brand-gold ${
                        isSelected ? "text-brand-gold-light" : "text-slate-400"
                      }`}
                    >
                      P{phase.id}. {phase.name}
                    </button>

                    {/* Gantt Bar */}
                    <div className="col-span-20 relative h-6 bg-slate-900/30 rounded flex items-center">
                      <button
                        onClick={() => setSelectedPhaseId(phase.id)}
                        style={{
                          gridColumnStart: colStart - 5,
                          gridColumnEnd: colStart - 5 + colSpan
                        }}
                        className={`absolute h-4 rounded transition-all duration-300 cursor-pointer ${
                          isSelected
                            ? "bg-brand-gold border border-brand-gold-light shadow-md shadow-brand-gold/20"
                            : "bg-brand-slate border border-slate-800 hover:border-slate-700"
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Selected Phase Details & Budget Allocation */}
      <div className="grid gap-8 lg:grid-cols-5">
        
        {/* Phase Details Card */}
        <div className="lg:col-span-3 rounded-2xl border border-brand-gold/20 bg-brand-slate/40 p-6 flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] uppercase font-bold text-brand-gold-light tracking-widest block">Phase Details Lookup</span>
                <h3 className="text-xl font-bold text-white mt-1">P{currentPhase.id}. {currentPhase.name}</h3>
                <span className="text-xs text-slate-400 font-light italic mt-0.5">{currentPhase.duration}</span>
              </div>
              <span className="text-xs bg-slate-900 border border-slate-800 px-3 py-1 rounded-md text-slate-300 font-medium">
                {currentPhase.id === 7 ? "Covered in Above" : `Budget: QAR ${currentPhase.budgetMin} – ${currentPhase.budgetMax} M`}
              </span>
            </div>

            <div className="h-px bg-slate-800" />

            <div className="space-y-4 text-sm">
              <div>
                <h4 className="text-xs font-semibold text-brand-gold uppercase tracking-wider mb-1">Core Work scope</h4>
                <p className="text-slate-300 text-xs font-light leading-relaxed">{currentPhase.activities}</p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-brand-gold uppercase tracking-wider mb-1">Core Staff Assignment</h4>
                <div className="flex flex-wrap gap-2 pt-1">
                  {currentPhase.team.map((member, idx) => (
                    <span key={idx} className="rounded bg-brand-navy-dark border border-slate-800/80 px-2.5 py-1 text-[10px] text-slate-300 font-medium">
                      👤 {member}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-brand-gold uppercase tracking-wider mb-1">Key Deliverable</h4>
                <p className="text-emerald-400 text-xs font-semibold">🏁 {currentPhase.deliverable}</p>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-800/60 pt-4 text-center text-xs text-slate-500 font-light">
            Click another phase label or bar in the timeline to inspect details
          </div>
        </div>

        {/* Budget Allocation Chart (Right side) */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-800 bg-brand-slate/20 p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Investment Split Per Phase</h3>
            
            <div className="space-y-4 pt-2">
              {phases.slice(0, 6).map((phase) => {
                const isSelected = selectedPhaseId === phase.id;
                // Calculate percent (max budget is 8M, let's use 8M as 100%)
                const pct = (phase.budgetMax / 8) * 100;
                
                return (
                  <div key={phase.id} className="space-y-1.5 cursor-pointer" onClick={() => setSelectedPhaseId(phase.id)}>
                    <div className="flex justify-between text-xs font-medium">
                      <span className={isSelected ? "text-brand-gold-light" : "text-slate-400"}>
                        Phase 0{phase.id}
                      </span>
                      <span className={isSelected ? "text-white" : "text-slate-300"}>
                        QAR {phase.budgetMin} – {phase.budgetMax} M
                      </span>
                    </div>
                    <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden">
                      <div
                        style={{ width: `${pct}%` }}
                        className={`h-full rounded-full transition-all duration-500 ${
                          isSelected ? "bg-brand-gold" : "bg-brand-slate/80 border border-slate-800"
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-slate-800/40 text-[9px] text-slate-500 font-light leading-snug">
            *Optimisation & model tuning (Phase 7) is funded inside operational deliverables across earlier sprints.
          </div>
        </div>
      </div>
    </div>
  );
}
