"use client";

import React, { useState } from "react";

export default function PerformanceTracking() {
  // ROI Calculator states
  const [employeeCount, setEmployeeCount] = useState<number>(300);
  const [avgSalary, setAvgSalary] = useState<number>(20000);
  const [routinePercentage, setRoutinePercentage] = useState<number>(45); // 45% of work is routine
  const [aiSavings, setAiSavings] = useState<number>(65); // 65% of routine work saved

  // Calculations
  const averageHourlyRate = avgSalary / 160; // 160 working hours a month
  const monthlyRoutineHours = 160 * (routinePercentage / 100);
  const monthlySavedHoursPerEmployee = monthlyRoutineHours * (aiSavings / 100);
  const monthlySavedQarPerEmployee = monthlySavedHoursPerEmployee * averageHourlyRate;
  
  const totalMonthlySavings = employeeCount * monthlySavedQarPerEmployee;
  const totalAnnualSavings = totalMonthlySavings * 12;

  // Task list comparison
  const tasks = [
    { name: "Drafting RFPs & Solicitations", before: 16, after: 4, unit: "hours", saved: "75%" },
    { name: "Vendor CV & Profile Screening", before: 40, after: 6, unit: "minutes", saved: "85%" },
    { name: "Invoice Extraction & PO Matching", before: 20, after: 3, unit: "minutes", saved: "85%" },
    { name: "Drafting Standard Leases (Pearl)", before: 45, after: 10, unit: "minutes", saved: "78%" },
    { name: "Facilities Maintenance Triage & Dispatch", before: 12, after: 2, unit: "minutes", saved: "83%" },
    { name: "Contract Compliance Checking", before: 8, after: 2, unit: "hours", saved: "75%" }
  ];

  return (
    <div className="space-y-12">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-brand-navy uppercase tracking-wide">Employee Performance & AI ROI Metrics</h2>
        <p className="text-xs text-slate-500 mt-1">Measuring how AI saves time at team levels while maintaining strict Qatar PDPL privacy controls.</p>
      </div>

      {/* Privacy Flow Visualizer */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-6 shadow-xs">
        <div>
          <h3 className="text-base font-bold text-brand-navy flex items-center gap-2">
            <svg className="h-5 w-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            PDPL Non-Negotiable Privacy Filter Flow
          </h3>
          <p className="text-xs text-slate-500 mt-1">Staff logs their work normally. Names and identifiers are stripped instantly before any analytics are stored.</p>
        </div>

        <div className="grid gap-3 text-center sm:grid-cols-3 md:grid-cols-5">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1">
            <span className="text-2xl">📋</span>
            <h4 className="font-bold text-brand-navy text-xs">01. Staff Logs</h4>
            <p className="text-[10px] text-slate-500 leading-tight font-light">Staff submit timesheets & ticket logs.</p>
          </div>

          <div className="hidden items-center justify-center text-slate-400 font-bold md:flex">➔</div>

          <div className="rounded-xl border border-brand-gold/30 bg-brand-gold-light/25 p-4 space-y-1 relative">
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 rounded bg-brand-gold px-1.5 py-0.5 text-[8px] font-extrabold uppercase text-brand-navy-dark">AI engine</div>
            <span className="text-2xl">🏷️</span>
            <h4 className="font-bold text-brand-navy text-xs">02. Task Classifier</h4>
            <p className="text-[10px] text-slate-550 leading-tight font-light">AI auto-categorizes tasks, such as writing reports.</p>
          </div>

          <div className="hidden items-center justify-center text-slate-400 font-bold md:flex">➔</div>

          <div className="rounded-xl border border-red-200 bg-red-50/50 p-4 space-y-1 relative">
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 rounded bg-red-500 px-1.5 py-0.5 text-[8px] font-extrabold uppercase text-white">Anonymizer</div>
            <span className="text-2xl">🛡️</span>
            <h4 className="font-bold text-red-700 text-xs">03. Privacy Filter</h4>
            <p className="text-[10px] text-slate-550 leading-tight font-light font-light">Deletes individual names, IDs & sensitive emails.</p>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs text-slate-650 font-light flex items-start gap-2.5">
          <span className="text-base">🔒</span>
          <div>
            <strong className="text-brand-navy font-semibold">Strict Rules:</strong> No keystroke logging. No screen recording. No individual performance leaderboards. Dashboards show department levels only, answering board questions like where bottlenecks are and which AI tool saves the most time.
          </div>
        </div>
      </div>

      {/* ROI Calculator Section */}
      <div className="grid gap-8 lg:grid-cols-5">
        
        {/* Interactive Sliders (Left 3 cols) */}
        <div className="lg:col-span-3 rounded-2xl border border-slate-200 bg-white p-6 md:p-8 space-y-6 shadow-xs">
          <h3 className="text-base font-bold text-brand-navy border-b border-slate-250 pb-2 uppercase tracking-wide">Board ROI Estimation Simulator</h3>
          
          <div className="space-y-5">
            {/* Slider 1: Employees */}
            <div className="space-y-2">
              <div className="flex flex-col gap-1 sm:flex-row sm:justify-between text-xs font-semibold">
                <span className="text-slate-600">Active Staff in Scope</span>
                <span className="text-brand-gold-dark">{employeeCount} employees</span>
              </div>
              <input
                type="range"
                min="50"
                max="1000"
                step="25"
                value={employeeCount}
                onChange={(e) => setEmployeeCount(Number(e.target.value))}
                className="w-full h-1.5 rounded-lg bg-slate-200 appearance-none cursor-pointer accent-brand-gold"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-light">
                <span>50 staff</span>
                <span>1,000 staff</span>
              </div>
            </div>

            {/* Slider 2: Monthly Salary */}
            <div className="space-y-2">
              <div className="flex flex-col gap-1 sm:flex-row sm:justify-between text-xs font-semibold">
                <span className="text-slate-600">Average Monthly Salary</span>
                <span className="text-brand-gold-dark">QAR {avgSalary.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="8000"
                max="40000"
                step="1000"
                value={avgSalary}
                onChange={(e) => setAvgSalary(Number(e.target.value))}
                className="w-full h-1.5 rounded-lg bg-slate-200 appearance-none cursor-pointer accent-brand-gold"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-light">
                <span>QAR 8,000</span>
                <span>QAR 40,000</span>
              </div>
            </div>

            {/* Slider 3: Routine Task Percentage */}
            <div className="space-y-2">
              <div className="flex flex-col gap-1 sm:flex-row sm:justify-between text-xs font-semibold">
                <span className="text-slate-600">Time Spent on Routine / Document Tasks</span>
                <span className="text-brand-gold-dark">{routinePercentage}% of workday</span>
              </div>
              <input
                type="range"
                min="15"
                max="75"
                step="5"
                value={routinePercentage}
                onChange={(e) => setRoutinePercentage(Number(e.target.value))}
                className="w-full h-1.5 rounded-lg bg-slate-200 appearance-none cursor-pointer accent-brand-gold"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-light">
                <span>15% (Low)</span>
                <span>75% (High)</span>
              </div>
            </div>

            {/* Slider 4: Time saved */}
            <div className="space-y-2">
              <div className="flex flex-col gap-1 sm:flex-row sm:justify-between text-xs font-semibold">
                <span className="text-slate-600">Expected AI Time Savings on Routine Tasks</span>
                <span className="text-brand-gold-dark">{aiSavings}% saved</span>
              </div>
              <input
                type="range"
                min="30"
                max="85"
                step="5"
                value={aiSavings}
                onChange={(e) => setAiSavings(Number(e.target.value))}
                className="w-full h-1.5 rounded-lg bg-slate-200 appearance-none cursor-pointer accent-brand-gold"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-light">
                <span>30% savings</span>
                <span>85% savings</span>
              </div>
            </div>
          </div>
        </div>

        {/* Results Card (Right 2 cols) */}
        <div className="lg:col-span-2 rounded-2xl border border-brand-navy-dark bg-gradient-to-br from-brand-navy to-brand-navy-dark p-6 flex flex-col justify-between shadow-md">
          <div className="space-y-6">
            <div>
              <span className="rounded bg-emerald-500/20 border border-emerald-500/30 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-emerald-300">
                Projected Savings Output
              </span>
              <h3 className="text-xl font-bold text-white mt-2">Annual Program Return</h3>
              <p className="text-xs text-slate-300 font-light mt-0.5">Based on simulated inputs</p>
            </div>

            <div className="h-px bg-brand-navy/60" />

            <div className="space-y-5">
              <div className="space-y-1">
                <span className="text-xs text-slate-300">Total Hours Reclaimed / Month</span>
                <p className="text-xl sm:text-2xl font-bold text-white">
                  {(monthlySavedHoursPerEmployee * employeeCount).toLocaleString(undefined, { maximumFractionDigits: 0 })} hrs
                  <span className="text-xs text-slate-400 font-light block mt-0.5">
                    ({monthlySavedHoursPerEmployee.toFixed(1)} hours per staff member)
                  </span>
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-xs text-slate-300">Estimated Annual ROI Value</span>
                <p className="text-2xl sm:text-3xl font-extrabold text-brand-gold-light tracking-tight">
                  QAR {totalAnnualSavings.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  <span className="text-xs text-slate-400 font-light block mt-0.5">
                    (QAR {totalMonthlySavings.toLocaleString(undefined, { maximumFractionDigits: 0 })} saved monthly)
                  </span>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-brand-navy/60 pt-4 space-y-2">
            <div className="flex justify-between text-[10px] text-slate-300">
              <span>Program Break-even Estimate:</span>
              <span className="text-brand-gold-light font-bold">12–18 Months</span>
            </div>
            <p className="text-[9px] text-slate-400 font-light leading-snug">
              *Savings values are based on wage-equivalent reclaimed capacity. Net profitability increases as routine operations scale.
            </p>
          </div>
        </div>
      </div>

      {/* Task Comparison Chart */}
      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-bold text-brand-navy border-b border-slate-250 pb-2 uppercase tracking-wide">Reclaimed Task Duration Details</h3>
          <p className="text-xs text-slate-500 mt-1">Expected time benchmarks comparing manual workflows vs AI assistant speeds.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {tasks.map((task, idx) => (
            <div key={idx} className="rounded-xl border border-slate-200 bg-white p-5 space-y-3 shadow-xs hover:border-brand-gold transition-all">
              <div className="flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-start">
                <h4 className="text-xs font-bold text-brand-navy sm:max-w-[70%]">{task.name}</h4>
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  {task.saved} Saved
                </span>
              </div>
              
              {/* Comparative bars */}
              <div className="space-y-2 pt-1 text-[10px]">
                {/* Before bar */}
                <div className="space-y-0.5">
                  <div className="flex justify-between text-slate-500">
                    <span>Before AI (Manual)</span>
                    <span>{task.before} {task.unit}</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded overflow-hidden">
                    <div className="h-full bg-red-400/80 rounded" style={{ width: "100%" }} />
                  </div>
                </div>

                {/* After bar */}
                <div className="space-y-0.5">
                  <div className="flex justify-between text-brand-gold-dark font-semibold">
                    <span>With AI Assistant</span>
                    <span>{task.after} {task.unit}</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded overflow-hidden">
                    <div className="h-full bg-brand-gold rounded" style={{ width: `${(task.after / task.before) * 100}%` }} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
