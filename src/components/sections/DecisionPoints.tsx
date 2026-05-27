"use client";

import React, { useState } from "react";

interface Decision {
  id: number;
  title: string;
  desc: string;
  impact: string;
}

export default function DecisionPoints() {
  const [approvals, setApprovals] = useState<{ [id: number]: boolean }>({
    1: false,
    2: false,
    3: false,
    4: false,
    5: false,
    6: false
  });

  const decisions: Decision[] = [
    {
      id: 1,
      title: "Confirm Procurement Copilot as Phase 1 Pilot Focus",
      desc: "Approve centering the initial AI workflows on procurement tender RFP building and bid evaluations.",
      impact: "Targets immediate -60% cycle time reduction and provides simple, audit-rich ROI metrics."
    },
    {
      id: 2,
      title: "Authorize 6-Week Dual-Stack Proof-of-Concept",
      desc: "Approve running a side-by-side POC comparing Microsoft Azure OpenAI vs Oracle AI Vector Search.",
      impact: "Evaluates exact model accuracy, latency, and subscription/licensing costs before scaling."
    },
    {
      id: 3,
      title: "Approve Document & Data Hub as Base Infrastructure",
      desc: "Approve funding the underlying ingestion pipelines, metadata catalogue, and search vector indices.",
      impact: "Serves as the foundation that all subsequent AI agents and chatbots will query."
    },
    {
      id: 4,
      title: "Appoint Data Privacy Officer & AI Governance Lead",
      desc: "Establish two dedicated governance roles reporting directly to the Risk Committee.",
      impact: "Ensures continuous compliance with Qatar PDPL and logs audit trails as expected by the QFMA."
    },
    {
      id: 5,
      title: "Authorize Phase 1 Pilot User Group (30–50 Staff)",
      desc: "Brief a select user group from Procurement, Finance, and Facilities, obtaining consent for early testing.",
      impact: "Provides early human-in-the-loop feedback to calibrate chatbot usability and prompt limits."
    },
    {
      id: 6,
      title: "Schedule Progress Board Update at Month 3",
      desc: "Calendar an executive session at the conclusion of Phase 1 to present pilot KPIs and the updated business case.",
      impact: "Allows the board to review real connection benchmarks before authorizing subsequent phase budgets."
    }
  ];

  const toggleApproval = (id: number) => {
    setApprovals(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const totalApproved = Object.values(approvals).filter(Boolean).length;
  const isFullyApproved = totalApproved === decisions.length;

  return (
    <div className="space-y-12">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white">Board Decision Points & Next Steps</h2>
        <p className="text-sm text-slate-400">Review required resolutions to transition the strategic proposal into program execution.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-5">
        
        {/* Interactive Resolutions Checklist (Left 3 cols) */}
        <div className="lg:col-span-3 space-y-4">
          <div className="flex justify-between items-center text-xs text-slate-400 mb-2">
            <span>Executive Board Checklist</span>
            <span className="font-semibold text-brand-gold-light">{totalApproved} of 6 Resolutions Checked</span>
          </div>

          {decisions.map((decision) => {
            const isApproved = approvals[decision.id];
            return (
              <div
                key={decision.id}
                onClick={() => toggleApproval(decision.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-4 ${
                  isApproved
                    ? "bg-brand-slate border-brand-gold text-white shadow-md shadow-brand-gold/5"
                    : "bg-brand-slate/20 border-slate-800/80 text-slate-400 hover:border-slate-800 hover:bg-brand-slate/30"
                }`}
              >
                {/* Circle Checkbox */}
                <div className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all ${
                  isApproved
                    ? "bg-brand-gold border-brand-gold text-brand-navy-dark font-extrabold"
                    : "border-slate-600 bg-transparent text-transparent"
                }`}>
                  ✓
                </div>

                <div className="space-y-1.5">
                  <h4 className="text-sm font-bold text-white leading-tight">
                    {decision.id}. {decision.title}
                  </h4>
                  <p className="text-xs text-slate-300 font-light leading-relaxed">{decision.desc}</p>
                  <p className="text-[10px] text-brand-gold-light italic">
                    <strong className="font-semibold text-brand-gold not-italic">Expected Benefit: </strong>
                    {decision.impact}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Strategy Recommendations Card (Right 2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Recommendation Overview */}
          <div className="rounded-2xl border border-brand-gold/30 bg-gradient-to-br from-brand-slate to-brand-navy-dark p-6 space-y-4 gold-pulse-glow">
            <div className="space-y-1">
              <span className="rounded-full bg-brand-gold/15 border border-brand-gold/20 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-brand-gold-light">
                Strategy Recommendation
              </span>
              <h3 className="text-xl font-bold text-white mt-2">Approve 3-Month Phase 1</h3>
            </div>

            <div className="h-px bg-slate-850" />

            <div className="space-y-3.5 text-xs text-slate-300 leading-relaxed font-light">
              <p>
                We recommend approving an immediate 3-month Phase 1 (Discovery & Setup) at a fixed cost of <strong className="text-white font-semibold">QAR 1.5 – 2.0 Millions</strong>.
              </p>
              <p>
                This covers the connection audit, security review, and a functional procurement pilot.
              </p>
              <p>
                At Month 3, the strategy team will return with real benchmark accuracy data, integration specs, and refined targets to decide on subsequent phases.
              </p>
            </div>
            
            <div className="pt-2">
              <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1.5">Financial Authorization</div>
              <div className="flex justify-between items-center rounded border border-brand-gold/10 bg-brand-navy-dark/80 px-3 py-2 text-xs font-semibold">
                <span className="text-slate-400">Phase 1 Allocation</span>
                <span className="text-brand-gold-light">QAR 1.5 – 2.0 M</span>
              </div>
            </div>
          </div>

          {/* Authorization status card */}
          <div className={`rounded-2xl border p-5 text-center transition-all ${
            isFullyApproved
              ? "bg-emerald-500/10 border-emerald-500 text-emerald-400"
              : "bg-slate-900/40 border-slate-800/80 text-slate-400"
          }`}>
            <span className="text-2xl mb-1 block">
              {isFullyApproved ? "🏁" : "⏳"}
            </span>
            <h4 className="font-bold text-sm text-white">
              {isFullyApproved ? "Resolutions Fully Checked" : "Board Approvals Pending"}
            </h4>
            <p className="text-[10px] font-light leading-snug mt-1 max-w-[200px] mx-auto">
              {isFullyApproved
                ? "The Office of the CEO is ready to launch the Phase 1 Discovery Sprints."
                : "Select resolutions on the left to simulate Board authorization approval."}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
