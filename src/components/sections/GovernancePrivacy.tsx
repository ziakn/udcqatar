"use client";

import React, { useState } from "react";

interface Risk {
  id: string;
  name: string;
  mitigation: string;
  owner: string;
  likelihood: number; // 1-5
  impact: number; // 1-5
}

interface Pillar {
  title: string;
  desc: string;
  law: string;
  icon: string;
}

export default function GovernancePrivacy() {
  const [selectedRiskId, setSelectedRiskId] = useState<string>("R1");
  const [activeTab, setActiveTab] = useState<"compliance" | "risks">("compliance");

  const pillars: Pillar[] = [
    { title: "PDPL Data Minimization", desc: "Collects only essential customer, employee, and supplier records. Strips personal details immediately via anonymization pipeline.", law: "Qatar PDPL Law", icon: "🔒" },
    { title: "PDPL Access & Erasure Rights", desc: "Supports individual requests to view, adjust, or delete their records within the Document Hub vector databases.", law: "Qatar PDPL Law", icon: "🗑️" },
    { title: "QFMA Continuous Auditing", desc: "Logs every single AI query, citations used, final generated answer, and human reviewer identity for regulator audits.", law: "QFMA Governance", icon: "📜" },
    { title: "CRA Cloud Sovereign Hosting", desc: "Aligns platform host nodes with CRA cloud frameworks, documenting a clear exit transition strategy to prevent vendor lock-in.", law: "CRA Cloud Policy", icon: "☁️" },
    { title: "Human Oversight Lock", desc: "Ensures no AI suggestions regarding contracts, financials, or recruitment are executed without explicit human manager review.", law: "Corporate Governance", icon: "👥" }
  ];

  const risks: Risk[] = [
    { id: "R1", name: "Data spread across many systems", mitigation: "Phase 1 data audit; MDM workstream; staged ingestion", owner: "Enterprise Architect", likelihood: 4, impact: 4 },
    { id: "R2", name: "Staff worried about being monitored", mitigation: "Open communication, team-level (not personal) metrics, AI shown as an assistant — not a watcher", owner: "HR Director", likelihood: 3, impact: 3 },
    { id: "R3", name: "Breaking PDPL rules", mitigation: "Appoint a Data Privacy Officer; PDPL impact assessment per phase; clear retention policies", owner: "Data Privacy Officer", likelihood: 2, impact: 5 },
    { id: "R4", name: "Old ERP hard to integrate", mitigation: "API-first design; dedicated integration sprint in Phase 1", owner: "CIO", likelihood: 4, impact: 3 },
    { id: "R5", name: "Locked in to one vendor", mitigation: "Use open standards (OpenAI-compatible APIs); document exit plan as CRA requires", owner: "Procurement", likelihood: 3, impact: 3 },
    { id: "R6", name: "AI makes up wrong answers ('hallucination')", mitigation: "Only RAG answers allowed, with citations; 'I don't know' is the default; human review on important outputs", owner: "AI Lead", likelihood: 3, impact: 4 },
    { id: "R7", name: "Cyber attack or data leak", mitigation: "Role-based access, encryption at rest and in transit, penetration test every release", owner: "CISO", likelihood: 1, impact: 5 },
    { id: "R8", name: "Scope grows without control", mitigation: "Phase-gated funding; KPI sign-off at end of each phase", owner: "Programme Sponsor", likelihood: 4, impact: 3 },
    { id: "R9", name: "Going over budget", mitigation: "Fixed-price contracts where possible; monthly steering review", owner: "PMO", likelihood: 3, impact: 3 }
  ];

  const currentRisk = risks.find(r => r.id === selectedRiskId) || risks[0];

  // Helper to check if a cell contains a risk
  const getRiskAt = (l: number, i: number) => {
    return risks.filter(r => r.likelihood === l && r.impact === i);
  };

  return (
    <div className="space-y-8">
      {/* Header and Toggle */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-800 pb-4 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">Governance, Privacy & Risk Controls</h2>
          <p className="text-sm text-slate-400">Strict alignment with Qatar regulatory acts (PDPL, QFMA, CRA) and program risk mitigation.</p>
        </div>
        
        <div className="flex rounded-lg bg-brand-slate/85 p-1 border border-brand-gold/10">
          <button
            onClick={() => setActiveTab("compliance")}
            className={`rounded-md px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === "compliance"
                ? "bg-brand-gold text-brand-navy-dark shadow"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Compliance Pillars
          </button>
          <button
            onClick={() => setActiveTab("risks")}
            className={`rounded-md px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === "risks"
                ? "bg-brand-gold text-brand-navy-dark shadow"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Risk Heatmap (9 Risks)
          </button>
        </div>
      </div>

      {/* Compliance Pillars Tab */}
      {activeTab === "compliance" && (
        <div className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {pillars.map((pillar, idx) => (
              <div key={idx} className="rounded-xl border border-slate-800 bg-brand-slate/25 p-5 space-y-4 hover:border-brand-gold/30 transition-all flex flex-col justify-between gold-border-glow">
                <div className="space-y-2">
                  <span className="text-3xl bg-brand-navy-dark border border-slate-800 p-2 rounded-lg inline-block">{pillar.icon}</span>
                  <h3 className="font-bold text-sm text-white pt-1">{pillar.title}</h3>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">{pillar.desc}</p>
                </div>
                <span className="inline-block text-[9px] uppercase tracking-wider font-extrabold text-brand-gold-light border-t border-slate-800/60 pt-2 mt-3">
                  ⚖️ {pillar.law}
                </span>
              </div>
            ))}
          </div>

          {/* External Data Policy Card */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/30 p-5 space-y-2">
            <h4 className="text-xs uppercase tracking-wider font-extrabold text-white flex items-center gap-1.5">
              <span>🌐</span> External Data Scraping & Feed Policy (Market Prices)
            </h4>
            <p className="text-xs text-slate-300 font-light leading-relaxed">
              Where UDC needs market comparison data (for example, competing property prices), the program will use licensed APIs or partner feeds wherever possible. If we have to scrape public sites, we will respect robots.txt and site terms, take only non-personal aggregate numbers, and ask Legal to review before using the data.
            </p>
          </div>
        </div>
      )}

      {/* Risks Heatmap Tab */}
      {activeTab === "risks" && (
        <div className="grid gap-8 lg:grid-cols-5">
          
          {/* Heatmap Grid (Left 3 cols) */}
          <div className="lg:col-span-3 rounded-2xl border border-slate-800 bg-brand-slate/10 p-5 space-y-4">
            <div className="flex justify-between items-center text-xs text-slate-400">
              <span>Likelihood vs Impact Heatmap Matrix</span>
              <div className="flex gap-3 text-[10px]">
                <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-red-500" /> High</span>
                <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-amber-500" /> Medium</span>
                <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-emerald-500" /> Low</span>
              </div>
            </div>

            {/* 5x5 Heatmap Matrix */}
            <div className="relative aspect-square w-full max-w-[450px] mx-auto grid grid-cols-5 grid-rows-5 gap-1.5 border-l-2 border-b-2 border-slate-700 pl-4 pb-4">
              
              {/* Build cells */}
              {Array.from({ length: 5 }, (_, rIdx) => {
                const impactVal = 5 - rIdx; // Y axis represents Impact (5 at top, 1 at bottom)
                return Array.from({ length: 5 }, (_, cIdx) => {
                  const likelihoodVal = cIdx + 1; // X axis Likelihood (1 on left, 5 on right)
                  const cellRisks = getRiskAt(likelihoodVal, impactVal);

                  // Determine background color based on quadrant severity
                  // Red (High): sum >= 7
                  // Yellow (Med): sum >= 5
                  // Green (Low): sum < 5
                  const sum = likelihoodVal + impactVal;
                  let bgClass = "bg-emerald-500/10 border-emerald-500/15";
                  if (sum >= 8) {
                    bgClass = "bg-red-500/20 border-red-500/30";
                  } else if (sum >= 6) {
                    bgClass = "bg-amber-500/20 border-amber-500/30";
                  }

                  return (
                    <div
                      key={`${rIdx}-${cIdx}`}
                      className={`relative rounded border ${bgClass} flex flex-wrap items-center justify-center gap-1 p-1`}
                    >
                      {cellRisks.map((risk) => {
                        const isSelected = selectedRiskId === risk.id;
                        return (
                          <button
                            key={risk.id}
                            onClick={() => setSelectedRiskId(risk.id)}
                            className={`flex h-6 w-6 items-center justify-center rounded-full text-[9px] font-bold border transition-all cursor-pointer ${
                              isSelected
                                ? "bg-white text-brand-navy-dark border-brand-gold scale-110 shadow-lg z-10"
                                : "bg-brand-navy-dark text-slate-300 border-slate-700 hover:border-brand-gold-light"
                            }`}
                          >
                            {risk.id}
                          </button>
                        );
                      })}
                    </div>
                  );
                });
              })}

              {/* Y Axis Label */}
              <div className="absolute -left-9 top-1/2 -rotate-90 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                Impact / Severity
              </div>

              {/* X Axis Label */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                Likelihood / Probability
              </div>
            </div>

            {/* Axes ticks label */}
            <div className="flex justify-between items-center text-[9px] font-semibold text-slate-500 uppercase tracking-widest mt-2 max-w-[450px] mx-auto px-6">
              <span>Low likelihood</span>
              <span>High likelihood</span>
            </div>
          </div>

          {/* Risk Mitigation Details (Right 2 cols) */}
          <div className="lg:col-span-2 rounded-2xl border border-brand-gold/25 bg-brand-slate/40 p-6 flex flex-col justify-between gold-pulse-glow">
            <div className="space-y-6">
              <div>
                <span className="rounded-full bg-slate-900 border border-slate-800 px-2.5 py-0.5 text-[9px] font-extrabold uppercase text-slate-300 tracking-wider">
                  Risk mitigation lookup
                </span>
                <h3 className="text-xl font-bold text-white mt-2">Risk {currentRisk.id}</h3>
                <h4 className="text-sm font-semibold text-slate-200 mt-1 leading-snug">{currentRisk.name}</h4>
              </div>

              <div className="h-px bg-slate-800" />

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-brand-navy-dark/50 p-2.5 rounded border border-slate-850">
                    <span className="text-[9px] uppercase tracking-wider text-slate-400 block">Likelihood</span>
                    <span className="font-semibold text-white">{currentRisk.likelihood} / 5</span>
                  </div>
                  <div className="bg-brand-navy-dark/50 p-2.5 rounded border border-slate-850">
                    <span className="text-[9px] uppercase tracking-wider text-slate-400 block">Impact</span>
                    <span className="font-semibold text-white">{currentRisk.impact} / 5</span>
                  </div>
                </div>

                <div>
                  <h5 className="text-[10px] uppercase tracking-wider text-brand-gold font-bold mb-1">Corporate Mitigation Plan</h5>
                  <p className="text-slate-300 text-xs font-light leading-relaxed">{currentRisk.mitigation}</p>
                </div>

                <div>
                  <h5 className="text-[10px] uppercase tracking-wider text-brand-gold font-bold mb-0.5">Assigned Owner</h5>
                  <p className="text-slate-200 text-xs font-medium">👤 {currentRisk.owner}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-850 pt-4 text-center text-[10px] text-slate-500 font-light">
              Click risk bubbles R1–R9 inside the matrix grid to inspect mitigation steps
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
