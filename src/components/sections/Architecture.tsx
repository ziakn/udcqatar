"use client";

import React, { useState } from "react";

interface Layer {
  id: number;
  name: string;
  subtitle: string;
  items: string[];
  details: string;
  icon: string;
  color: string;
  border: string;
}

interface Component {
  name: string;
  desc: string;
  notes: string;
  icon: string;
}

export default function Architecture() {
  const [selectedLayer, setSelectedLayer] = useState<number>(3); // default to AI/RAG Layer

  const layers: Layer[] = [
    {
      id: 4,
      name: "Delivery & Interaction Layer",
      subtitle: "The user interfaces where employees and customers access the AI",
      items: ["Teams & Web Chatbots", "WhatsApp Business API", "Email Notifications", "Executive dashboards"],
      details: "Delivers outputs cleanly using existing communication systems. Built on responsive web clients, Twilio integrations, and certified BSP platforms for WhatsApp, ensuring a unified corporate front-end with zero employee friction.",
      icon: "📱",
      color: "from-blue-600/20 to-blue-500/10 text-blue-300",
      border: "border-blue-500/30"
    },
    {
      id: 3,
      name: "AI & RAG Core Intelligence",
      subtitle: "Semantic matching, LLM queries, and safety filters",
      items: ["Sovereign LLMs / Hosting", "Vector Search & Indexing", "Prompt Safety Guardrails", "Human-in-the-Loop review routing"],
      details: "Combines keyword search and semantic vector databases (e.g. Azure AI Search, Oracle AI Vector Search) to look up real, verified UDC records before generating answers. Safety filters block hallucinations and restrict answers to cited facts only.",
      icon: "🧠",
      color: "from-brand-gold/25 to-brand-gold/10 text-brand-gold-light",
      border: "border-brand-gold/40"
    },
    {
      id: 2,
      name: "Ingestion & Document Hub",
      subtitle: "Data cleaning, metadata tagging, and optical character recognition (OCR)",
      items: ["Automated Data Pipelines", "Document OCR Reader", "Metadata Cataloguing", "Retention & Archiving Manager"],
      details: "Acts as the single point of truth. Processes raw scanned PDF contracts, emails, and DB records. Tags files by department, date, and security level, then archives them according to Qatar PDPL constraints.",
      icon: "🗄️",
      color: "from-slate-600/20 to-slate-500/10 text-slate-300",
      border: "border-slate-500/30"
    },
    {
      id: 1,
      name: "Source Systems & Databases",
      subtitle: "UDC's existing applications where data natively lives",
      items: ["ERP & Finance systems", "CRM / Leasing DBs", "CMMS (Facilities)", "Corporate emails & network shares"],
      details: "Integrates directly with UDC's ERP, CRM, and facilities management networks via read-only APIs or secure file shares. Ensures no duplicate data entry while keeping source data secure behind existing permissions.",
      icon: "💾",
      color: "from-purple-600/20 to-purple-500/10 text-purple-300",
      border: "border-purple-500/30"
    }
  ];

  const designRules = [
    { title: "Cited answers, not opinions", desc: "Every AI response must list active citations back to official documents in the hub. If documents are missing, the AI says 'I don't know'." },
    { title: "Mixed search (Keyword + Meaning)", desc: "Combines strict keyword lookup (for exact contract terms or IDs) with semantic vector search (for conceptual queries) to ensure accuracy." },
    { title: "Human review on key actions", desc: "Critical decisions such as bid evaluations, invoice payment approvals, or recruitment invites always require a manager's validation." },
    { title: "Full audit trails", desc: "Every prompt, document citation, generated response, and approval is logged against the active employee name for QFMA and PDPL governance." },
    { title: "Strict data minimization", desc: "Personally identifiable information (PII) is masked at ingestion and retained only for the minimum period legally required by PDPL." }
  ];

  const components: Component[] = [
    { name: "Data pipelines", desc: "Pulls structured data from ERP/CRM and unstructured documents from drives; runs scanned files through OCR.", notes: "Executes on regular schedules", icon: "🔄" },
    { name: "Metadata catalogue", desc: "Tags each document by department, project, date, and confidentiality level.", notes: "Governs role-based access", icon: "🏷️" },
    { name: "Search & vector index", desc: "Maintains a real-time combined index supporting exact-match and concept-based queries.", notes: "The foundation of all RAG tools", icon: "🔍" },
    { name: "Automatic summaries", desc: "Creates 5-bullet, abstract previews for large uploads (e.g. 30-page contracts).", notes: "Saved next to original files", icon: "📝" },
    { name: "Deadline scanner", desc: "Performs daily scans for expiring contracts, leases, permits, or insurance coverages.", notes: "Triggers WhatsApp/email alerts", icon: "⏰" },
    { name: "Access control & audit", desc: "Synchronizes permissions with active directory; logs searches, queries, and downloads.", notes: "Crucial for QFMA & compliance", icon: "🛡️" }
  ];

  const activeLayer = layers.find(l => l.id === selectedLayer) || layers[1];

  return (
    <div className="space-y-12">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white">System Architecture & Document Hub</h2>
        <p className="text-sm text-slate-400">Enterprise RAG architecture layout and structural components.</p>
      </div>

      {/* Layer Stack Diagram & Info Card */}
      <div className="grid gap-8 lg:grid-cols-5">
        {/* Layer Stack (Left side) */}
        <div className="lg:col-span-3 flex flex-col gap-3 justify-center">
          <div className="text-xs uppercase font-bold text-slate-500 tracking-wider mb-1">Interactive System Architecture Stack</div>
          {layers.map((layer) => {
            const isSelected = selectedLayer === layer.id;
            return (
              <button
                key={layer.id}
                onClick={() => setSelectedLayer(layer.id)}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-300 relative cursor-pointer overflow-hidden ${
                  isSelected
                    ? "bg-brand-slate/85 border-brand-gold text-white shadow-xl translate-x-2"
                    : "bg-brand-slate/20 border-slate-800/80 text-slate-400 hover:bg-brand-slate/30 hover:border-slate-700/80"
                }`}
              >
                {/* Background glow for selected layer */}
                {isSelected && (
                  <div className="absolute inset-0 bg-radial from-brand-gold/10 to-transparent pointer-events-none" />
                )}
                <div className="flex items-start gap-3 relative z-10">
                  <span className="text-xl pt-0.5">{layer.icon}</span>
                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase font-semibold text-brand-gold-light tracking-wide">Layer 0{layer.id}</span>
                    <h3 className="font-bold text-sm text-white">{layer.name}</h3>
                    <p className="text-xs text-slate-400 font-light truncate max-w-md">{layer.subtitle}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Layer Info Card (Right side) */}
        <div className="lg:col-span-2 rounded-2xl border border-brand-gold/20 bg-brand-slate/40 p-6 flex flex-col justify-between gold-pulse-glow">
          <div className="space-y-6">
            <div>
              <span className="text-3xl">{activeLayer.icon}</span>
              <span className="block text-[10px] uppercase font-bold text-brand-gold-light tracking-wider mt-2">Selected Layer Details</span>
              <h3 className="text-xl font-bold text-white mt-1">{activeLayer.name}</h3>
              <p className="text-xs text-slate-400 mt-1 italic">{activeLayer.subtitle}</p>
            </div>

            <div className="h-px bg-slate-800/60" />

            <div className="space-y-4">
              <div>
                <h4 className="text-xs uppercase tracking-wider text-brand-gold font-semibold mb-2">Technical Description</h4>
                <p className="text-slate-300 text-sm font-light leading-relaxed">{activeLayer.details}</p>
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-wider text-brand-gold font-semibold mb-2">Key Framework Technologies</h4>
                <ul className="grid grid-cols-2 gap-2 text-xs text-slate-300">
                  {activeLayer.items.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-1.5 font-light">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-slate-800/60 text-[10px] text-slate-400 text-right">
            Click another layer to explore architecture
          </div>
        </div>
      </div>

      {/* Grid of Design Rules */}
      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-bold text-white border-b border-slate-800 pb-2">Five System Design Rules</h3>
          <p className="text-sm text-slate-400 mt-1">Core governance principles baked directly into the platform code.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {designRules.map((rule, idx) => (
            <div key={idx} className="rounded-xl border border-slate-800 bg-brand-slate/20 p-5 space-y-2 hover:border-brand-gold/30 transition-all gold-border-glow">
              <div className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-gold/20 text-brand-gold-light text-xs font-bold">
                  {idx + 1}
                </span>
                <h4 className="text-xs uppercase tracking-wider text-white font-bold leading-tight">{rule.title}</h4>
              </div>
              <p className="text-xs text-slate-400 font-light leading-relaxed">{rule.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Document & Data Hub Component Grid */}
      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-bold text-white border-b border-slate-800 pb-2">Document & Data Hub Key Components</h3>
          <p className="text-sm text-slate-400 mt-1">Functional engines driving the ingestion, indexing, and compliance storage.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {components.map((comp, idx) => (
            <div key={idx} className="rounded-xl border border-slate-800 bg-brand-slate/30 p-5 flex items-start gap-4 hover:border-brand-gold/20 transition-all">
              <span className="text-3xl bg-brand-navy-dark border border-brand-gold/10 p-2.5 rounded-lg">{comp.icon}</span>
              <div className="space-y-1">
                <h4 className="font-bold text-white text-sm">{comp.name}</h4>
                <p className="text-xs text-slate-300 font-light leading-relaxed">{comp.desc}</p>
                <span className="inline-block text-[10px] text-brand-gold-light font-medium bg-brand-gold/5 px-2 py-0.5 rounded border border-brand-gold/10">
                  {comp.notes}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
