"use client";

import React, { useState } from "react";

interface WorkflowStep {
  stage: number;
  stageName: string;
  humanTitle: string;
  humanDesc: string;
  aiTitle: string;
  aiDesc: string;
  kpiGain: string;
}

interface MatrixItem {
  area: string;
  humanRole: string;
  aiRole: string;
  icon: string;
}

export default function ProcurementWorkflow() {
  const [activeStage, setActiveStage] = useState<number>(1);

  const workflow: WorkflowStep[] = [
    {
      stage: 1,
      stageName: "Need & RFP Draft",
      humanTitle: "Define Scope & Budget",
      humanDesc: "Procurement officer identifies company requirement, defines core scope of work, budget threshold, and technical constraints.",
      aiTitle: "Generate RFP Draft",
      aiDesc: "Retrieves past related RFPs from the Document Hub, copies successful clauses, and drafts a standard template RFP in minutes.",
      kpiGain: "-50% drafting time"
    },
    {
      stage: 2,
      stageName: "Launch & Onboard",
      humanTitle: "RFP Review & Publish",
      humanDesc: "Officer reviews the AI-generated RFP draft, adjusts technical specifics, publishes to the vendor portal, and handles questions.",
      aiTitle: "OCR & Sanctions Check",
      aiDesc: "Performs OCR on incoming supplier applications, extracts KYC data, audits trade licenses, and checks international sanctions lists.",
      kpiGain: "-67% vendor screening"
    },
    {
      stage: 3,
      stageName: "Tender Evaluation",
      humanTitle: "Review Bids & Select",
      humanDesc: "Human panel reviews the summarized comparisons, interviews qualified shortlists, and makes the final supplier selection.",
      aiTitle: "Rank & Compare Bids",
      aiDesc: "Extracts pricing tables, delivery schedules, and compliance ratios from bids. Compares them side-by-side and ranks bids.",
      kpiGain: "-60% evaluation time"
    },
    {
      stage: 4,
      stageName: "Award & Contract",
      humanTitle: "Approve Final Terms",
      humanDesc: "Management approves the award, leads contract negotiations on flagged terms, and authorizes agreement finalization.",
      aiTitle: "Draft Contract & PO",
      aiDesc: "Generates standard purchase orders and drafts contract agreements based on standard template and winning vendor bid data.",
      kpiGain: "-45% drafting effort"
    },
    {
      stage: 5,
      stageName: "Execution & Monitoring",
      humanTitle: "Signoff & Oversight",
      humanDesc: "Human executives execute the contract, oversee work delivery, and handle vendor relations.",
      aiTitle: "Deadline Scanner & Alerts",
      aiDesc: "Continuously parses the contract, schedules milestones, monitors deliverables, and sends automatic deadline alerts via WhatsApp.",
      kpiGain: "Zero missed deadlines"
    }
  ];

  const matrix: MatrixItem[] = [
    { area: "Procurement & Tendering", humanRole: "Vendor selection decisions, negotiation approval, final signoff", aiRole: "Drafting RFPs, reading incoming bids, side-by-side contract summaries", icon: "🤝" },
    { area: "Leasing & Sales", humanRole: "Pricing authorization thresholds, signing leases, customer relationship building", aiRole: "Property matching searches, basic inquiry responses, lease drafting", icon: "🏢" },
    { area: "Facilities Management", humanRole: "Safety calls, manual dispatch decisions, vendor relations", aiRole: "Triage maintenance requests, scoring ticket priority, lookup equipment manuals", icon: "🔧" },
    { area: "Finance & Accounts", humanRole: "Payment approval thresholds, accounting policy overrides, audits signoff", aiRole: "Scanning invoices (OCR), matching invoices to POs, automated ledger coding", icon: "💰" },
    { area: "Human Resources", humanRole: "Hiring selections, sensitive staff discussions, culture initiatives", aiRole: "CV screening comparison, HR policy question responses, onboarding checklists", icon: "👥" }
  ];

  const currentStep = workflow.find(w => w.stage === activeStage) || workflow[0];

  return (
    <div className="space-y-12">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-brand-navy uppercase tracking-wide">Procurement Copilot & Responsibility Model</h2>
        <p className="text-xs text-slate-500 mt-1">Illustrating how human officers retain authority while AI accelerators automate routine tasks.</p>
      </div>

      {/* Swimlane Stepper */}
      <div className="space-y-6">
        <div className="text-[10px] uppercase font-bold text-slate-550 tracking-wider">Interactive 5-Stage Assisted Procurement Process</div>
        
        {/* Step Buttons */}
        <div className="flex gap-2 overflow-x-auto border-b border-slate-200 pb-4 md:grid md:grid-cols-5">
          {workflow.map((step) => {
            const isSelected = activeStage === step.stage;
            return (
              <button
                key={step.stage}
                onClick={() => setActiveStage(step.stage)}
                className={`min-w-[130px] text-center py-3 rounded-lg border transition-all cursor-pointer md:min-w-0 ${
                  isSelected
                    ? "bg-white border-brand-gold text-brand-navy shadow-sm scale-102"
                    : "bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-brand-navy"
                }`}
              >
                <div className="text-[10px] uppercase font-bold text-brand-gold-dark">Stage 0{step.stage}</div>
                <div className="text-xs font-bold text-slate-700 truncate px-1">{step.stageName}</div>
              </button>
            );
          })}
        </div>

        {/* Parallel Human vs AI Card */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Human Responsibility Card */}
          <div className="rounded-2xl border border-blue-200 bg-white p-6 flex flex-col justify-between shadow-xs">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-blue-600">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-50 text-xs font-extrabold border border-blue-200">H</span>
                <span className="text-xs uppercase tracking-wider font-extrabold">Human Officer (Decides)</span>
              </div>
              <h3 className="text-lg font-bold text-brand-navy">{currentStep.humanTitle}</h3>
              <p className="text-slate-650 text-xs font-light leading-relaxed">{currentStep.humanDesc}</p>
            </div>
            <div className="mt-8 border-t border-slate-100 pt-3 text-[10px] text-blue-600/75 italic">
              Human staff maintain 100% control, signoff, and oversight
            </div>
          </div>

          {/* AI Assistance Card */}
          <div className="rounded-2xl border border-brand-gold/35 bg-white p-6 flex flex-col justify-between shadow-xs">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-brand-gold-dark">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-gold-light text-xs font-extrabold border border-brand-gold/30">AI</span>
                <span className="text-xs uppercase tracking-wider font-extrabold">AI Copilot (Speeds Up)</span>
              </div>
              <h3 className="text-lg font-bold text-brand-navy">{currentStep.aiTitle}</h3>
              <p className="text-slate-650 text-xs font-light leading-relaxed">{currentStep.aiDesc}</p>
            </div>
            <div className="mt-8 border-t border-slate-100 pt-3 flex flex-col gap-1 sm:flex-row sm:justify-between sm:items-center text-[10px]">
              <span className="text-brand-gold-dark font-extrabold uppercase">{currentStep.kpiGain}</span>
              <span className="text-slate-500 italic">Automated routine pipeline work</span>
            </div>
          </div>
        </div>
      </div>

      {/* Cross-Departmental Matrix */}
      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-bold text-brand-navy border-b border-slate-200 pb-2 uppercase tracking-wide">Human-AI Collaboration Across Departments</h3>
          <p className="text-xs text-slate-500 mt-1">Extending the same role boundaries (Human Decides, AI Accelerates) to all divisions.</p>
        </div>
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-550 font-bold uppercase tracking-wider">
                <th className="p-4 w-1/4">Business Area</th>
                <th className="p-4 w-3/8">Human Responsibility</th>
                <th className="p-4 w-3/8">AI Automation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-650 font-light">
              {matrix.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50 transition-all">
                  <td className="p-4 font-bold text-brand-navy flex items-center gap-2">
                    <span className="text-lg bg-slate-50 p-1 rounded border border-slate-200">{item.icon}</span>
                    {item.area}
                  </td>
                  <td className="p-4 leading-relaxed">{item.humanRole}</td>
                  <td className="p-4 leading-relaxed text-brand-gold-dark font-semibold">{item.aiRole}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
