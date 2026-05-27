"use client";

import React, { useState } from "react";

interface BusinessArea {
  id: string;
  name: string;
  tasks: string;
  docs: string;
  icon: string;
}

interface UseCase {
  id: number;
  area: string;
  title: string;
  desc: string;
  inputs: string;
  outputs: string;
  kpi: string;
  effort: number; // 0 to 100
  impact: number; // 0 to 100
  type: "Quick Win" | "Strategic Bet" | "Fill-in";
}

export default function BusinessAreas() {
  const [activeTab, setActiveTab] = useState<"areas" | "cases">("areas");
  const [selectedArea, setSelectedArea] = useState<string | null>("procurement");
  const [selectedCase, setSelectedCase] = useState<number | null>(1);

  const areas: BusinessArea[] = [
    { id: "procurement", name: "Procurement & Tendering", tasks: "Writing RFPs, reviewing bids, awarding contracts, managing purchase orders", docs: "RFPs, bids, contracts, vendor scorecards", icon: "🤝" },
    { id: "supplier", name: "Supplier Onboarding", tasks: "Collecting vendor data, checking documents, screening for sanctions", docs: "Trade licences, financial statements, KYC documents", icon: "📋" },
    { id: "leasing", name: "Leasing & Sales", tasks: "Listing units, arranging viewings, handling offers, signing leases (Pearl & Gewan)", docs: "Unit inventory, customer enquiries, lease templates", icon: "🏢" },
    { id: "facilities", name: "Facilities Management", tasks: "Tracking assets, taking maintenance requests, scheduling preventive work", docs: "Sensor data, work orders, equipment manuals", icon: "🔧" },
    { id: "projects", name: "Projects & Contracts", tasks: "Running tenders, tracking milestones, processing invoices and retentions", docs: "Project plans, contracts, change orders, drawings", icon: "🏗️" },
    { id: "finance", name: "Finance & Close", tasks: "Closing the books, reconciling accounts, supporting audits, reporting", docs: "Invoices, bank statements, ledger entries", icon: "💰" },
    { id: "hr", name: "Human Resources", tasks: "Hiring, onboarding, training, performance reviews, payroll", docs: "CVs, contracts, training records, timesheets", icon: "👥" },
    { id: "performance", name: "Employee Performance", tasks: "Measuring how long tasks take and how much time AI saves at team level", docs: "Anonymous time logs, task category data (no personal scoring)", icon: "📈" },
    { id: "ir", name: "Investor Relations", tasks: "Producing regulator filings, answering analyst questions, briefing the board", docs: "Financial statements, presentations, press releases", icon: "📊" },
    { id: "marketing", name: "Marketing & CRM", tasks: "Capturing leads, running campaigns, measuring customer satisfaction", docs: "Web leads, campaign results, survey data", icon: "📣" }
  ];

  const useCases: UseCase[] = [
    { id: 1, area: "Procurement", title: "RFP Builder & Bid Evaluator", desc: "Drafts RFPs, ranks vendor bids, and highlights key contract points side by side.", inputs: "Old RFPs, supplier records, incoming bid documents", outputs: "Draft RFPs, ranked vendor lists, contract highlights", kpi: "Procurement Cycle Time ↓", effort: 35, impact: 85, type: "Quick Win" },
    { id: 2, area: "Supplier Onboarding", title: "Smart Vendor Onboarding", desc: "Performs OCR on trade licenses and financials, screens against sanctions lists, and flags risk flags.", inputs: "Vendor PDFs, global sanctions databases", outputs: "Risk flags alert, vendor background profile, Q&A answers", kpi: "Onboarding duration ↓", effort: 20, impact: 80, type: "Quick Win" },
    { id: 3, area: "Leasing & Sales", title: "Pearl Resident Chatbot", desc: "Conversational property matching assistant for prospective Pearl & Gewan unit buyers.", inputs: "Unit inventory databases, CRM history", outputs: "Tailored property recommendations, viewing bookings", kpi: "Lead-to-deal conversion ↑", effort: 45, impact: 90, type: "Quick Win" },
    { id: 4, area: "Leasing & Sales", title: "Smart Rental Pricing", desc: "Dynamic pricing model recommending pearl unit rental rates based on market data and occupancy.", inputs: "Historical leases, occupancy rates, external competitor pricing", outputs: "Optimized unit pricing recommendations", kpi: "Rental yield & occupancy ↑", effort: 70, impact: 75, type: "Strategic Bet" },
    { id: 5, area: "Facilities", title: "Smart Facilities Triage", desc: "Conversational support bot sorting tenant maintenance requests, classifying priority, and assigning tickets.", inputs: "Resident logs, manual work orders", outputs: "Automated work-order creation, dispatch alerts", kpi: "Maintenance repair time ↓", effort: 40, impact: 82, type: "Quick Win" },
    { id: 6, area: "Facilities", title: "Predictive Asset Breakdowns", desc: "Analyzes building sensor anomalies to schedule preventive maintenance before physical failures occur.", inputs: "HVAC and elevator sensor logs, equipment manuals", outputs: "Diagnostics report, preventive maintenance schedule", kpi: "Unscheduled downtime ↓", effort: 85, impact: 78, type: "Strategic Bet" },
    { id: 7, area: "Projects", title: "Project Milestone Scanner", desc: "Compares contract deadlines against actual project status, alerting PMO of bottlenecks.", inputs: "Project plans, construction logs, subcontractor contracts", outputs: "Delays prediction alert, schedule adjustment advice", kpi: "On-time project delivery ↑", effort: 65, impact: 80, type: "Strategic Bet" },
    { id: 8, area: "Finance", title: "AP Invoice Reader & Matcher", desc: "Reads invoice PDFs, matches line items with Purchase Orders, and codes ledger accounts.", inputs: "Invoices, Purchase Orders, bank records", outputs: "Matched entries, anomaly alerts, close commentary", kpi: "Month-end close days ↓", effort: 60, impact: 83, type: "Strategic Bet" },
    { id: 9, area: "HR", title: "CV Screener & Onboarder", desc: "Filters incoming job applications against specifications and runs a Q&A agent for new employees.", inputs: "CV documents, internal company policies", outputs: "Ranked candidates list, personalized onboarding timeline", kpi: "Time-to-hire & compliance ↓", effort: 25, impact: 72, type: "Quick Win" },
    { id: 10, area: "Employee Performance", title: "Task Time-Saved Analytics", desc: "Classifies team timesheets automatically to calculate the return on investment of AI tools.", inputs: "Anonymous timesheets, program logs", outputs: "Team productivity dashboards, training suggestions", kpi: "Time spent on routine work ↓", effort: 30, impact: 68, type: "Fill-in" },
    { id: 11, area: "Investor Relations & Marketing", title: "IR FAQ & Marketing Lead Scorer", desc: "Creates cited answers to investor inquiries and scores incoming digital marketing leads.", inputs: "Financial filings, web campaign metrics", outputs: "Cited FAQ answers, high-value lead list", kpi: "Investor query response & deal rate ↑", effort: 28, impact: 75, type: "Quick Win" }
  ];

  const currentCase = useCases.find(c => c.id === selectedCase) || useCases[0];
  const currentArea = areas.find(a => a.id === selectedArea) || areas[0];

  return (
    <div className="space-y-8">
      {/* Header and Toggle */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-4 md:flex-row md:items-center">
        <div>
          <h2 className="text-xl font-bold text-brand-navy uppercase tracking-wide">Business Areas & AI Priorities</h2>
          <p className="text-xs text-slate-500 mt-1">Mapping UDC&apos;s corporate scope to targeted high-impact AI use cases.</p>
        </div>
        <div className="grid grid-cols-2 rounded-lg bg-slate-100 p-1 border border-slate-200 shadow-inner sm:flex">
          <button
            onClick={() => setActiveTab("areas")}
            className={`rounded px-3 py-2 text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === "areas"
                ? "bg-brand-gold text-brand-navy-dark shadow-sm"
                : "text-slate-550 hover:text-brand-navy"
            }`}
          >
            10 Business Areas
          </button>
          <button
            onClick={() => setActiveTab("cases")}
            className={`rounded px-3 py-2 text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === "cases"
                ? "bg-brand-gold text-brand-navy-dark shadow-sm"
                : "text-slate-550 hover:text-brand-navy"
            }`}
          >
            11 AI Use Cases (Matrix)
          </button>
        </div>
      </div>

      {/* Tab content 1: Business Areas list */}
      {activeTab === "areas" && (
        <div className="space-y-6">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Areas Sidebar */}
            <div className="lg:col-span-1 flex gap-2 overflow-x-auto pb-1 lg:block lg:max-h-[500px] lg:space-y-2 lg:overflow-y-auto lg:pr-2 scrollbar-thin">
              {areas.map((area) => (
                <button
                  key={area.id}
                  onClick={() => setSelectedArea(area.id)}
                  className={`min-w-[210px] lg:min-w-0 lg:w-full text-left p-4 rounded-xl border transition-all cursor-pointer flex items-center gap-3 ${
                    selectedArea === area.id
                      ? "bg-white border-brand-gold text-brand-navy shadow-sm"
                      : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-brand-navy"
                  }`}
                >
                  <span className="text-2xl">{area.icon}</span>
                  <span className="font-bold text-xs uppercase tracking-wider">{area.name}</span>
                </button>
              ))}
            </div>

            {/* Area Details View */}
            <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-5 md:p-8 flex flex-col justify-between shadow-xs">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{currentArea.icon}</span>
                  <h3 className="text-xl md:text-2xl font-bold text-brand-navy">{currentArea.name}</h3>
                </div>
                
                <div className="h-px bg-slate-200" />

                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-brand-gold-dark font-extrabold mb-2">Main Corporate Tasks</h4>
                    <p className="text-slate-650 text-sm font-light leading-relaxed">{currentArea.tasks}</p>
                  </div>

                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-brand-gold-dark font-extrabold mb-2">Documents & Data Handled</h4>
                    <p className="text-slate-650 text-sm font-light leading-relaxed">{currentArea.docs}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-slate-200 pt-4 flex flex-col gap-1 sm:flex-row sm:justify-between sm:items-center text-xs text-slate-500">
                <span>UDC Corporate Schema</span>
                <span className="text-brand-gold-dark font-semibold">Click another area to inspect</span>
              </div>
            </div>
          </div>

          {/* Working Assumption Box */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-2 shadow-xs">
            <h4 className="text-xs uppercase tracking-wider font-extrabold text-brand-gold-dark flex items-center gap-1.5">
              <span>⚠️</span> Technical Working Assumption
            </h4>
            <p className="text-xs text-slate-600 font-light leading-relaxed">
              We do not yet know the exact ERP, CRM, and CMMS systems UDC uses. The recommendations assume modern systems that can connect through APIs. A short discovery phase (Phase 1) will check and audit connection points.
            </p>
          </div>
        </div>
      )}

      {/* Tab content 2: Impact-Effort Matrix */}
      {activeTab === "cases" && (
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Scatter Plot Card */}
          <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-4 md:p-6 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-brand-navy uppercase tracking-wider">Impact-Effort Priority Matrix</span>
                <div className="hidden sm:flex gap-4 text-xs font-semibold">
                  <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Quick Win</span>
                  <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-brand-gold" /> Strategic Bet</span>
                  <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-blue-500" /> Fill-in</span>
                </div>
              </div>

              {/* The interactive SVG plot */}
              <div className="relative aspect-square sm:aspect-[16/10] w-full border border-slate-200 bg-slate-50 rounded-xl p-4 sm:p-6 select-none overflow-hidden">
                {/* Quadrants labels overlay */}
                <div className="absolute top-4 left-4 pointer-events-none">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-600/60">Quick Wins</span>
                </div>
                <div className="absolute top-4 right-4 pointer-events-none text-right">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-brand-gold-dark/60">Strategic Bets</span>
                </div>
                <div className="absolute bottom-4 left-4 pointer-events-none">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-blue-600/50">Fill-ins</span>
                </div>
                <div className="absolute bottom-4 right-4 pointer-events-none text-right">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-red-500/50">Avoid (High Effort)</span>
                </div>

                {/* Grid Axes Lines */}
                <svg className="absolute inset-0 h-full w-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                  {/* Grid quadrants splitting lines */}
                  <line x1="50" y1="0" x2="50" y2="100" stroke="#CBD5E1" strokeWidth="0.5" strokeDasharray="3,3" />
                  <line x1="0" y1="50" x2="100" y2="50" stroke="#CBD5E1" strokeWidth="0.5" strokeDasharray="3,3" />
                </svg>

                {/* SVG Coordinate elements */}
                <div className="relative h-full w-full">
                  {useCases.map((uc) => {
                    const left = uc.effort;
                    const bottom = uc.impact;
                    
                    let dotColor = "bg-emerald-500 shadow-emerald-500/20";
                    let ringColor = "ring-emerald-500/20 group-hover:ring-emerald-500/40";
                    if (uc.type === "Strategic Bet") {
                      dotColor = "bg-brand-gold shadow-brand-gold/20";
                      ringColor = "ring-brand-gold/20 group-hover:ring-brand-gold/40";
                    } else if (uc.type === "Fill-in") {
                      dotColor = "bg-blue-500 shadow-blue-500/20";
                      ringColor = "ring-blue-500/20 group-hover:ring-blue-500/40";
                    }

                    const isSelected = selectedCase === uc.id;

                    return (
                      <button
                        key={uc.id}
                        onClick={() => setSelectedCase(uc.id)}
                        style={{ left: `${left}%`, bottom: `${bottom}%` }}
                        className={`absolute group -translate-x-1/2 translate-y-1/2 p-2 focus:outline-none cursor-pointer transition-all ${
                          isSelected ? "z-20 scale-125" : "z-10"
                        }`}
                      >
                        <span className={`relative flex h-5 w-5 items-center justify-center rounded-full ring-4 ${ringColor} transition-all ${
                          isSelected ? "ring-8" : ""
                        }`}>
                          <span className={`h-2.5 w-2.5 rounded-full ${dotColor} transition-transform group-hover:scale-110`} />
                          
                          {/* Label tooltip */}
                          <span className={`absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-brand-navy text-white px-2 py-0.5 text-[9px] border border-brand-navy-dark transition-opacity pointer-events-none ${
                            isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                          }`}>
                            {uc.id}. {uc.area}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Axes labels */}
              <div className="hidden sm:flex justify-between items-center text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-2 px-1">
                <span>← Low Effort (Fast to Build)</span>
                <span>Effort / Complexity</span>
                <span>High Effort (Hard to Build) →</span>
              </div>
            </div>
            
            <div className="text-xs text-slate-550 mt-4 border-t border-slate-200 pt-4 font-light">
              <strong className="text-brand-gold-dark">Board Strategy Tip:</strong> Start with <strong className="text-emerald-600">Quick Wins</strong> (Top-Left) in the first 12 months (e.g. Procurement Copilot, Supplier Onboarding) to yield fast ROI before pursuing <strong className="text-brand-gold-dark">Strategic Bets</strong>.
            </div>
          </div>

          {/* Details Sidebar Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between shadow-xs">
            <div className="space-y-6">
              <div>
                <span className="rounded bg-brand-gold-light/65 border border-brand-gold/25 px-2.5 py-0.5 text-[9px] font-bold tracking-wider uppercase text-brand-gold-dark">
                  {currentCase.area} Use Case #{currentCase.id}
                </span>
                <h3 className="text-xl font-bold text-brand-navy mt-2">{currentCase.title}</h3>
                <span className={`inline-block text-[10px] font-bold uppercase px-2 py-0.5 rounded mt-1.5 ${
                  currentCase.type === "Quick Win" 
                    ? "bg-emerald-500/10 text-emerald-600 border border-emerald-500/20" 
                    : currentCase.type === "Strategic Bet"
                    ? "bg-brand-gold-light/50 text-brand-gold-dark border border-brand-gold/30"
                    : "bg-blue-500/10 text-blue-600 border border-blue-500/20"
                }`}>
                  {currentCase.type}
                </span>
              </div>

              <div className="h-px bg-slate-200" />

              <div className="space-y-4">
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1">What the AI does</h4>
                  <p className="text-slate-650 text-sm font-light leading-relaxed">{currentCase.desc}</p>
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1">Inputs Needed</h4>
                  <p className="text-slate-650 text-sm font-light">{currentCase.inputs}</p>
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1">Outputs Generated</h4>
                  <p className="text-slate-650 text-sm font-light">{currentCase.outputs}</p>
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-wider text-brand-gold-dark font-semibold mb-1">Main KPI Target</h4>
                  <p className="text-emerald-600 text-sm font-semibold">{currentCase.kpi}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-200 pt-4 text-center text-xs text-slate-400 font-light">
              Click a dot in the chart to inspect use case
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
