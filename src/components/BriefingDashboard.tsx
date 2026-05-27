"use client";

import React, { useState, useEffect } from "react";
import ExecutiveSummary from "./sections/ExecutiveSummary";
import BusinessAreas from "./sections/BusinessAreas";
import Architecture from "./sections/Architecture";
import ProcurementWorkflow from "./sections/ProcurementWorkflow";
import PerformanceTracking from "./sections/PerformanceTracking";
import Roadmap from "./sections/Roadmap";
import VendorComparison from "./sections/VendorComparison";
import GovernancePrivacy from "./sections/GovernancePrivacy";
import ChatPlayground from "./sections/ChatPlayground";
import DecisionPoints from "./sections/DecisionPoints";

interface MenuItem {
  id: number;
  label: string;
  shortLabel: string;
  icon: string;
}

export default function BriefingDashboard() {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [viewMode, setViewMode] = useState<"dashboard" | "presentation">("dashboard");

  const menuItems: MenuItem[] = [
    { id: 0, label: "Executive Summary", shortLabel: "Summary", icon: "📄" },
    { id: 1, label: "Business Areas & Use Cases", shortLabel: "Priorities", icon: "🎯" },
    { id: 2, label: "System Architecture", shortLabel: "Architecture", icon: "🌐" },
    { id: 3, label: "Procurement Copilot", shortLabel: "Procurement", icon: "🤝" },
    { id: 4, label: "Performance & ROI", shortLabel: "Performance", icon: "📈" },
    { id: 5, label: "Roadmap & Budgets", shortLabel: "Roadmap", icon: "📅" },
    { id: 6, label: "Vendor Technology Options", shortLabel: "Vendors", icon: "🖥️" },
    { id: 7, label: "Governance & Risk Matrix", shortLabel: "Governance", icon: "🛡️" },
    { id: 8, label: "Interactive Chat Play", shortLabel: "Playground", icon: "💬" },
    { id: 9, label: "Decision Points & Steps", shortLabel: "Decisions", icon: "🏁" }
  ];

  // Key navigation for presentation mode
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (viewMode !== "presentation") return;
      if (e.key === "ArrowRight" || e.key === "Space") {
        e.preventDefault();
        setActiveTab((prev) => Math.min(prev + 1, menuItems.length - 1));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setActiveTab((prev) => Math.max(prev - 0, prev - 1));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [viewMode, menuItems.length]);

  const renderSection = () => {
    switch (activeTab) {
      case 0:
        return <ExecutiveSummary onStart={() => setActiveTab(1)} />;
      case 1:
        return <BusinessAreas />;
      case 2:
        return <Architecture />;
      case 3:
        return <ProcurementWorkflow />;
      case 4:
        return <PerformanceTracking />;
      case 5:
        return <Roadmap />;
      case 6:
        return <VendorComparison />;
      case 7:
        return <GovernancePrivacy />;
      case 8:
        return <ChatPlayground />;
      case 9:
        return <DecisionPoints />;
      default:
        return <ExecutiveSummary onStart={() => setActiveTab(1)} />;
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background text-brand-navy font-sans">
      
      {/* Sidebar Navigation */}
      <aside className="hidden md:flex flex-col w-[280px] shrink-0 border-r border-slate-200 bg-brand-navy p-5 justify-between relative z-20">
        <div className="space-y-6">
          {/* Logo Brand area */}
          <div className="space-y-1 pl-2">
            <div className="flex items-center gap-2">
              <span className="text-xl">🏛️</span>
              <span className="font-extrabold text-lg text-white uppercase tracking-wider">UDC Qatar</span>
            </div>
            <p className="text-[10px] text-brand-gold uppercase font-bold tracking-widest leading-none">Office of the CEO Portal</p>
          </div>

          <div className="h-px bg-gradient-to-r from-brand-gold/30 to-transparent" />

          {/* Navigation Links */}
          <nav className="space-y-1">
            {menuItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    isActive
                      ? "bg-brand-gold text-brand-navy-dark border-l-2 border-brand-gold-dark shadow"
                      : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                  }`}
                >
                  <span className="text-sm">{item.icon}</span>
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* View Mode & Footer */}
        <div className="space-y-4">
          <div className="rounded-lg bg-brand-navy-dark/40 border border-brand-navy/40 p-2 text-center flex">
            <button
              onClick={() => setViewMode("dashboard")}
              className={`flex-1 text-[10px] font-bold uppercase py-1.5 rounded transition-all cursor-pointer ${
                viewMode === "dashboard"
                  ? "bg-brand-gold text-brand-navy-dark shadow"
                  : "text-slate-450 hover:text-white"
              }`}
            >
              Portal View
            </button>
            <button
              onClick={() => setViewMode("presentation")}
              className={`flex-1 text-[10px] font-bold uppercase py-1.5 rounded transition-all cursor-pointer ${
                viewMode === "presentation"
                  ? "bg-brand-gold text-brand-navy-dark shadow"
                  : "text-slate-450 hover:text-white"
              }`}
            >
              Slide Deck
            </button>
          </div>

          <div className="pl-2 text-[9px] text-slate-500 font-medium">
            <span>© UDC Qatar · May 2026</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full relative z-10 overflow-hidden">
        
        {/* Top Header Bar */}
        <header className="border-b border-slate-200 bg-white px-6 py-4 flex items-center justify-between shrink-0 shadow-xs">
          <div className="flex items-center gap-3">
            {/* Mobile Menu indicator (renders on smaller screens) */}
            <span className="text-xl md:hidden">🏛️</span>
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Strategic AI Roadmap</span>
              <h2 className="text-sm font-bold text-brand-navy leading-tight">AI Automation & Document Hub</h2>
            </div>
          </div>

          <div className="flex items-center gap-3 text-[10px] font-semibold">
            <span className="hidden lg:inline bg-brand-gold-light/60 border border-brand-gold/20 px-2 py-0.5 rounded text-brand-gold-dark uppercase tracking-wider">
              24m Horizon · 7 Phases
            </span>
            <span className="hidden sm:inline bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded text-slate-600 uppercase tracking-wider">
              May 2026
            </span>
            <span className="bg-red-50 border border-red-100 px-2.5 py-0.5 rounded text-red-600 uppercase tracking-wider font-extrabold">
              Confidential
            </span>
          </div>
        </header>

        {/* Content Wrapper */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 bg-background relative scrollbar-thin">
          
          {/* Mobile navigation quick slider */}
          <div className="md:hidden flex overflow-x-auto gap-2 pb-4 mb-4 border-b border-slate-200 scrollbar-none">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider whitespace-nowrap cursor-pointer transition-all ${
                  activeTab === item.id
                    ? "bg-brand-gold text-brand-navy-dark"
                    : "bg-white text-slate-600 border border-slate-200"
                }`}
              >
                {item.icon} {item.shortLabel}
              </button>
            ))}
          </div>

          {/* Presentation Slide View Shell */}
          {viewMode === "presentation" ? (
            <div className="min-h-[500px] flex flex-col justify-between">
              
              {/* Actual Section Content */}
              <div className="flex-1 pb-12">
                {renderSection()}
              </div>

              {/* Slide Nav Footer controls */}
              <div className="border-t border-slate-200 pt-4 flex items-center justify-between mt-8">
                <button
                  onClick={() => setActiveTab((prev) => Math.max(0, prev - 1))}
                  disabled={activeTab === 0}
                  className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold px-4 py-2 text-slate-700 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed transition-all"
                >
                  ◀ Previous
                </button>

                {/* Dot markers */}
                <div className="hidden sm:flex gap-1.5">
                  {menuItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`h-2 w-2 rounded-full transition-all cursor-pointer ${
                        activeTab === item.id ? "bg-brand-gold w-4" : "bg-slate-300 hover:bg-slate-400"
                      }`}
                    />
                  ))}
                </div>

                {activeTab === menuItems.length - 1 ? (
                  <button
                    onClick={() => {
                      setViewMode("dashboard");
                      setActiveTab(0);
                    }}
                    className="flex items-center gap-1.5 rounded-lg bg-brand-navy text-xs font-bold px-4 py-2 text-white hover:bg-brand-navy-dark cursor-pointer transition-all shadow"
                  >
                    Finish Deck 🏁
                  </button>
                ) : (
                  <button
                    onClick={() => setActiveTab((prev) => Math.min(menuItems.length - 1, prev + 1))}
                    className="flex items-center gap-1.5 rounded-lg bg-brand-gold text-xs font-bold px-4 py-2 text-brand-navy-dark hover:bg-brand-gold-dark cursor-pointer transition-all shadow"
                  >
                    Next Slide ▶
                  </button>
                )}
              </div>

            </div>
          ) : (
            // Default Dashboard Portal View (renders Section normally)
            <div className="max-w-6xl mx-auto">
              {renderSection()}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
