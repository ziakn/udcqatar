"use client";

import React, { useState } from "react";

interface VendorStack {
  id: string;
  name: string;
  avatar: string;
  desc: string;
  rag: string;
  chatbot: string;
  whatsapp: string;
  analytics: string;
  siPartners: string;
  strengths: string;
  tradeoffs: string;
  scores: {
    qatar: number; // presence in Qatar (1-5)
    maturity: number; // AI maturity (1-5)
    integration: number; // ease of integration (1-5)
    tco: number; // total cost efficiency (1-5)
    compliance: number; // compliance fit (1-5)
    localPartners: number; // partner depth (1-5)
  };
}

export default function VendorComparison() {
  const [selectedVendor, setSelectedVendor] = useState<string>("azure");

  const vendors: VendorStack[] = [
    {
      id: "azure",
      name: "Microsoft Azure Stack",
      avatar: "☁️",
      desc: "Cloud-first, enterprise-grade AI architecture leveraging Microsoft's local Qatar datacenter infrastructure.",
      rag: "Azure AI Search + Azure OpenAI",
      chatbot: "Azure AI Bot Service / Copilot Studio",
      whatsapp: "Twilio / MEEZA localized partner",
      analytics: "Power BI Pro / Premium",
      siPartners: "Mannai (Gold Partner), MEEZA, PWC, Deloitte",
      strengths: "Fastest setup speed, highest AI model maturity (OpenAI models), local sovereign datacenter in Qatar.",
      tradeoffs: "High licensing costs that grow with scale; cloud usage bounds pricing limits.",
      scores: { qatar: 5, maturity: 5, integration: 4, tco: 3, compliance: 5, localPartners: 5 }
    },
    {
      id: "oracle",
      name: "Oracle Enterprise Stack",
      avatar: "🟥",
      desc: "Database-native vector tools optimized for companies with large legacy Oracle ERP installations.",
      rag: "Oracle AI Vector Search (26.ai)",
      chatbot: "Oracle Digital Assistant (ODA)",
      whatsapp: "Ooredoo / sovereign gateway provider",
      analytics: "Oracle Analytics Cloud (OAC)",
      siPartners: "Ooredoo, Oracle direct channel partners",
      strengths: "Deep integration with native Oracle ERP data layers, solid security features, sovereign options.",
      tradeoffs: "Higher database licensing costs, smaller chatbot ecosystem, slower AI feature releases.",
      scores: { qatar: 4, maturity: 3, integration: 5, tco: 2, compliance: 5, localPartners: 3 }
    },
    {
      id: "open",
      name: "Open-Source / Best-of-Breed",
      avatar: "🔓",
      desc: "Custom-assembled architecture using open standards, vector databases, and self-hosted models.",
      rag: "OpenSearch / Pinecone / Weaviate + hosted LLM",
      chatbot: "Rasa / Botpress / LangChain framework",
      whatsapp: "Direct Meta Cloud API + custom gateway",
      analytics: "Metabase / Superset / Grafana",
      siPartners: "Specialist boutique consulting firms, custom build SI",
      strengths: "Max system flexibility, zero licensing lock-in, lowest software acquisition costs.",
      tradeoffs: "High internal software engineering required, minimal local support channels, compliance verification burden.",
      scores: { qatar: 2, maturity: 4, integration: 3, tco: 5, compliance: 3, localPartners: 2 }
    }
  ];

  const currentVendor = vendors.find(v => v.id === selectedVendor) || vendors[0];

  const criteriaLabels = [
    { key: "qatar", label: "Presence in Qatar" },
    { key: "maturity", label: "AI Model Maturity" },
    { key: "integration", label: "Ease of Integration" },
    { key: "tco", label: "Cost Efficiency (TCO)" },
    { key: "compliance", label: "PDPL Compliance Fit" },
    { key: "localPartners", label: "Local Partner Support" }
  ];

  return (
    <div className="space-y-12">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-brand-navy">Vendor & Technology Stack Options</h2>
        <p className="text-sm text-slate-500">Comparing Azure, Oracle, and Open-Source structures on executive selection criteria.</p>
      </div>

      {/* Vendor Selector Tabs */}
      <div className="grid gap-2 p-1 rounded-xl bg-slate-100 border border-slate-200 sm:grid-cols-3 sm:gap-3">
        {vendors.map((v) => {
          const isSelected = selectedVendor === v.id;
          return (
            <button
              key={v.id}
              onClick={() => setSelectedVendor(v.id)}
              className={`p-3 sm:p-4 rounded-lg border transition-all text-left sm:text-center flex flex-row sm:flex-col items-center gap-2 sm:gap-1.5 cursor-pointer focus:outline-none ${
                isSelected
                  ? "bg-white border-brand-gold text-brand-navy shadow-sm"
                  : "bg-transparent border-transparent text-slate-500 hover:text-brand-navy hover:border-slate-200"
              }`}
            >
              <span className="text-2xl">{v.avatar}</span>
              <span className="text-xs font-bold leading-tight uppercase tracking-wider">{v.name}</span>
            </button>
          );
        })}
      </div>

      {/* Grid of Scores & Component Table */}
      <div className="grid gap-8 lg:grid-cols-5">
        
        {/* Scorecard Meters (Left 2 cols) */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between shadow-sm">
          <div className="space-y-5">
            <h3 className="text-sm font-bold text-brand-navy uppercase tracking-wider">Evaluation Scorecard</h3>
            
            <div className="space-y-4">
              {criteriaLabels.map((item) => {
                const scoreValue = currentVendor.scores[item.key as keyof typeof currentVendor.scores];
                
                return (
                  <div key={item.key} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-650 font-medium">{item.label}</span>
                      <span className="text-brand-gold font-bold">{scoreValue} / 5</span>
                    </div>
                    {/* Meter bar */}
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-200/50">
                      <div
                        className="h-full bg-brand-gold rounded-full"
                        style={{ width: `${(scoreValue / 5) * 100}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-8 border-t border-slate-150 pt-4 text-[9px] text-slate-400 font-light leading-snug">
            *Scores rated on suitability for UDC Qatar&apos;s requirements as of May 2026. Microsoft Azure is recommended due to local cloud presence and OpenAI capabilities.
          </div>
        </div>

        {/* Selected Vendor Components & Details (Right 3 cols) */}
        <div className="lg:col-span-3 rounded-2xl border border-slate-200 bg-white p-6 md:p-8 space-y-6 shadow-sm gold-border-glow">
          <div>
            <h3 className="text-xl font-bold text-brand-navy">{currentVendor.name} Architecture</h3>
            <p className="text-xs text-slate-555 font-light mt-1 leading-relaxed">{currentVendor.desc}</p>
          </div>

          <div className="h-px bg-slate-200" />

          {/* Component Specs */}
          <div className="grid gap-4 sm:grid-cols-2 text-xs">
            <div className="space-y-1 bg-slate-50 p-3 rounded-lg border border-slate-200">
              <span className="text-[10px] text-slate-500 uppercase font-semibold">RAG & Search Engine</span>
              <p className="text-brand-navy font-bold">{currentVendor.rag}</p>
            </div>
            <div className="space-y-1 bg-slate-50 p-3 rounded-lg border border-slate-200">
              <span className="text-[10px] text-slate-500 uppercase font-semibold">Chatbot Framework</span>
              <p className="text-brand-navy font-bold">{currentVendor.chatbot}</p>
            </div>
            <div className="space-y-1 bg-slate-50 p-3 rounded-lg border border-slate-200">
              <span className="text-[10px] text-slate-500 uppercase font-semibold">WhatsApp Integration</span>
              <p className="text-brand-navy font-bold">{currentVendor.whatsapp}</p>
            </div>
            <div className="space-y-1 bg-slate-50 p-3 rounded-lg border border-slate-200">
              <span className="text-[10px] text-slate-500 uppercase font-semibold">BI & Analytics</span>
              <p className="text-brand-navy font-bold">{currentVendor.analytics}</p>
            </div>
          </div>

          <div className="h-px bg-slate-200" />

          {/* Strengths & Weaknesses */}
          <div className="space-y-3.5 text-xs">
            <div>
              <span className="text-teal-800 font-bold block mb-1">✓ Primary Advantage</span>
              <p className="text-slate-600 font-light leading-relaxed">{currentVendor.strengths}</p>
            </div>
            <div>
              <span className="text-brand-gold-dark font-bold block mb-1">✗ Key Trade-off</span>
              <p className="text-slate-600 font-light leading-relaxed">{currentVendor.tradeoffs}</p>
            </div>
            <div>
              <span className="text-slate-500 font-bold block mb-1">Local Implementation Channels</span>
              <p className="text-slate-600 font-light italic">{currentVendor.siPartners}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
