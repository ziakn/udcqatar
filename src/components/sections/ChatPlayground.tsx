"use client";

import React, { useState, useEffect, useRef } from "react";

interface Message {
  sender: "user" | "ai" | "system";
  text: string;
  citation?: string;
  timestamp: string;
}

interface Agent {
  id: string;
  name: string;
  avatar: string;
  subtitle: string;
  systemPrompt: string;
  prompts: string[];
  replies: { [key: string]: { text: string; citation: string } };
}

export default function ChatPlayground() {
  const [activeAgentId, setActiveAgentId] = useState<string>("procurement");
  const [messages, setMessages] = useState<{ [agentId: string]: Message[] }>({
    procurement: [],
    leasing: [],
    facilities: [],
    deadline: []
  });
  const [customInput, setCustomInput] = useState<string>("");
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const agents: Agent[] = [
    {
      id: "procurement",
      name: "Procurement Copilot",
      avatar: "🤝",
      subtitle: "Internal RFP drafting & bid parsing support",
      systemPrompt: "Constrained by UDC Procurement Manual §5.2.3. Direct RAG lookup only. Evaluates bids on price, compliance, and timeline.",
      prompts: [
        "Draft a purchase order for IT equipment from Vendor X: 10 laptops and 5 monitors, standard terms.",
        "Compare bid pricing proposals from Vendor Y and Vendor Z.",
      ],
      replies: {
        "Draft a purchase order for IT equipment from Vendor X: 10 laptops and 5 monitors, standard terms.": {
          text: "Draft PO ready (ref: PO-2026-0418).\n\n• Vendor X\n• 10× Dell Latitude 5440 @ QAR 4,200\n• 5× Dell P2422H @ QAR 1,150\n• Total: QAR 47,750\n• Delivery: 14 days\n• Payment: NET-30\n\nRouting to Procurement Manager for approval.",
          citation: "Sourced from UDC Procurement Manual §5.2.3 (preferred vendor list, IT category). Vendor X compliance status: CURRENT."
        },
        "Compare bid pricing proposals from Vendor Y and Vendor Z.": {
          text: "Bid Comparison complete:\n\n• Vendor Y: Total QAR 142,000, 10-day lead time, 94% compliance.\n• Vendor Z: Total QAR 138,500, 18-day lead time, 89% compliance.\n\nRecommendation: Vendor Y exhibits higher compliance and faster delivery for a 2.5% premium.",
          citation: "Parsed from RFP-2026-012 (IT Infrastructure upgrade bids) & Vendor portfolios in UDC Document Hub."
        }
      }
    },
    {
      id: "leasing",
      name: "Leasing Helper Chatbot",
      avatar: "🏢",
      subtitle: "Pearl & Gewan resident unit matching bot",
      systemPrompt: "RAG over dynamic property inventory DBs. Captures prospective tenant leads and unit views.",
      prompts: [
        "What 2-bedroom apartments are available on The Pearl?",
        "Are units available on Gewan Island next month?",
      ],
      replies: {
        "What 2-bedroom apartments are available on The Pearl?": {
          text: "Three units currently available on The Pearl with 2 bedrooms:\n\n1. Apt 101Q — Porto Arabia (QAR 2.5 M, sea view)\n2. Apt 45D — Viva Bahriya (QAR 2.7 M, marina view)\n3. Apt 76L — Qanat Quartier (QAR 2.6 M, canal view)\n\nAll units include underground parking and pool access. Would you like to schedule a viewing?",
          citation: "Pearl Residential Leasing Catalogue (Ref: PL-CAT-2026-V5). Dynamic Inventory status updated 4 hours ago."
        },
        "Are units available on Gewan Island next month?": {
          text: "Gewan Island units (Crystal Residence) are currently booking for leasing beginning June 2026. 1-bedroom apartments start at QAR 12,000/month. Standard security deposit is 1-month equivalent.",
          citation: "Gewan Island Leasing Charter (Ref: GI-LC-2026). Units under final commissioning stages."
        }
      }
    },
    {
      id: "facilities",
      name: "Facilities Maintenance Triage",
      avatar: "🔧",
      subtitle: "Resident service request router",
      systemPrompt: "Identifies elevator, cooling, HVAC, plumbing tickets. Priority A-C routing logic.",
      prompts: [
        "Elevator 3 in Tower 4 has stopped working.",
        "AC is blowing warm air in apartment 802, Porto Arabia.",
      ],
      replies: {
        "Elevator 3 in Tower 4 has stopped working.": {
          text: "Acknowledged. Safety first: please do not attempt to operate the elevator door.\n\nI have created work order WO-2026-1842 at Priority A (urgent — vertical transport). The on-call Facilities Maintenance team has been notified and will dispatch within 30 minutes. You will receive an SMS confirmation shortly.",
          citation: "UDC FM Standard Operations Manual (Section 4.1 - Critical Elevator Failure Protocol)."
        },
        "AC is blowing warm air in apartment 802, Porto Arabia.": {
          text: "Created service ticket WO-2026-1890. Category: HVAC Maintenance. Priority B (Standard — 4-hour response window). Technicians scheduled to arrive between 14:00 and 16:00 today.",
          citation: "HVAC Operational Manual §3.2 (Service level agreements for Pearl Residential Towers)."
        }
      }
    },
    {
      id: "deadline",
      name: "WhatsApp Alert Scanner",
      avatar: "⏰",
      subtitle: "Scheduled contract expiration alerts",
      systemPrompt: "Simulates WhatsApp system push alerts. Notifies directors of insurance, lease, and permit expirations.",
      prompts: [
        "Trigger Daily Insurance Expiration checks.",
      ],
      replies: {
        "Trigger Daily Insurance Expiration checks.": {
          text: "🚨 *UDC ALERT: Insurance Expiration Reminder*\n\nReminder: Property Insurance Policy POL-2025-0033 expires on 2026-06-01.\n\n• Renewal Premium: QAR 412,000 (vs QAR 398,000 last year, +3.5%)\n• Claims Filed in 2025: None\n\nAction Required: Forward to Finance Director by 28 May 2026.",
          citation: "Source document: hub:/insurance/POL-2025-0033.pdf"
        }
      }
    }
  ];

  const currentAgent = agents.find(a => a.id === activeAgentId) || agents[0];

  // Auto scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const getWelcomeMessages = (agent: Agent): Message[] => {
    const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    return [
      {
        sender: "system",
        text: `Agent initialized: ${agent.name}. Prompt rules: ${agent.systemPrompt}`,
        timestamp
      },
      {
        sender: "ai",
        text: `Hello! I am the UDC ${agent.name} engine. I look up verified Document Hub data before answering. Click a template prompt below or type your query.`,
        timestamp
      }
    ];
  };

  const visibleMessages = messages[activeAgentId].length > 0
    ? messages[activeAgentId]
    : getWelcomeMessages(currentAgent);

  // Handle sending a message
  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: Message = { sender: "user", text, timestamp };

    // Append user message
    setMessages(prev => {
      const existingMessages = prev[activeAgentId].length > 0 ? prev[activeAgentId] : getWelcomeMessages(currentAgent);
      return {
        ...prev,
        [activeAgentId]: [...existingMessages, userMsg]
      };
    });

    setCustomInput("");
    setIsTyping(true);

    // Simulate AI thinking and RAG lookup
    setTimeout(() => {
      let aiText = "";
      let citation = "";

      // Check if matches template reply
      if (currentAgent.replies[text]) {
        aiText = currentAgent.replies[text].text;
        citation = currentAgent.replies[text].citation;
      } else {
        // Strict RAG Rule 1 fallback
        aiText = `I ran search queries in the UDC Document & Data Hub database matching your terms, but since there is no verified source document containing this information in my context, under Rule 1, I reply: I do not know.`;
        citation = "Database Vector Query failed (Result: 0 source documents matched). Rule 1 constraint triggered.";
      }

      const aiMsg: Message = { sender: "ai", text: aiText, citation, timestamp };

      setMessages(prev => ({
        ...prev,
        [activeAgentId]: [...prev[activeAgentId], aiMsg]
      }));
      setIsTyping(false);
    }, 1200);
  };

  const handleResetChat = () => {
    setMessages(prev => ({
      ...prev,
      [activeAgentId]: []
    }));
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-brand-navy">Interactive AI Chat Playground</h2>
        <p className="text-sm text-slate-500">Try out the 4 sample RAG chatbots. Experience the strict source citation guidelines firsthand.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-4 lg:h-[600px]">
        {/* Agent Switcher Sidebar */}
        <div className="lg:col-span-1 flex gap-2 overflow-x-auto bg-slate-50 border border-slate-200 rounded-xl p-3 lg:h-full lg:flex-col lg:overflow-y-auto">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2 pl-1">Target AI Agents</span>
          {agents.map((agent) => {
            const isSelected = activeAgentId === agent.id;
            return (
              <button
                key={agent.id}
                onClick={() => setActiveAgentId(agent.id)}
                className={`min-w-[220px] lg:min-w-0 lg:w-full text-left p-3 rounded-lg border transition-all text-xs cursor-pointer ${
                  isSelected
                    ? "bg-white border-brand-gold text-brand-navy shadow-sm"
                    : "bg-transparent border-transparent text-slate-500 hover:bg-slate-100 hover:text-brand-navy"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-xl">{agent.avatar}</span>
                  <div className="truncate">
                    <div className="font-bold text-brand-navy">{agent.name}</div>
                    <div className="text-[9px] text-slate-500 truncate mt-0.5">{agent.subtitle}</div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Chat Window Interface */}
        <div className="lg:col-span-3 border border-slate-200 bg-white rounded-xl flex flex-col h-[70vh] min-h-[520px] lg:h-full relative overflow-hidden shadow-sm">
          
          {/* Chat Window Header */}
          <div className="border-b border-slate-150 bg-slate-50 p-3 sm:p-4 flex justify-between items-center gap-3">
            <div className="flex items-center gap-2.5">
              <span className="text-2xl">{currentAgent.avatar}</span>
              <div>
                <h3 className="text-sm font-bold text-brand-navy leading-tight">{currentAgent.name}</h3>
                <span className="text-[9px] uppercase tracking-wider text-brand-gold font-bold">RAG Enabled Engine</span>
              </div>
            </div>
            <button
              onClick={handleResetChat}
              className="text-xs text-slate-650 hover:text-brand-navy bg-white hover:bg-slate-100 px-2.5 py-1 rounded border border-slate-200 transition-all cursor-pointer shadow-sm"
            >
              Reset Chat
            </button>
          </div>

          {/* Chat Messages Body */}
          <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-4 scrollbar-thin">
            {visibleMessages.map((msg, idx) => {
              if (msg.sender === "system") {
                return (
                  <div key={idx} className="flex justify-center">
                    <span className="rounded bg-slate-100 border border-slate-200 px-3 py-1 text-[9px] font-mono text-slate-500 uppercase tracking-wider text-center">
                      ⚙️ {msg.text}
                    </span>
                  </div>
                );
              }

              const isAI = msg.sender === "ai";
              return (
                <div key={idx} className={`flex ${isAI ? "justify-start" : "justify-end"}`}>
                  <div className={`max-w-[92%] sm:max-w-[80%] rounded-xl px-3 py-2.5 sm:px-4 sm:py-3 text-xs space-y-2 leading-relaxed ${
                    isAI 
                      ? "bg-slate-50 text-slate-700 border border-slate-200 rounded-tl-none" 
                      : "bg-brand-gold-light/60 text-brand-navy border border-brand-gold/30 rounded-tr-none"
                  }`}>
                    {/* Message Text */}
                    <p className="whitespace-pre-line">{msg.text}</p>
                    
                    {/* Citations Footer */}
                    {isAI && msg.citation && (
                      <div className="border-t border-slate-200 pt-1.5 mt-2 flex items-start gap-1 text-[10px] text-brand-gold-dark italic leading-normal font-medium">
                        <span className="text-xs font-semibold not-italic">📖</span>
                        <span>{msg.citation}</span>
                      </div>
                    )}
                    <span className="block text-[8px] text-slate-400 text-right mt-1">{msg.timestamp}</span>
                  </div>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex justify-start">
                <div className="rounded-xl px-4 py-3 bg-slate-50 border border-slate-200 rounded-tl-none flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-gold animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-gold animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-gold animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Quick Prompts Helper */}
          <div className="p-3 border-t border-slate-200 bg-slate-50 space-y-1.5 z-10">
            <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Template Board Inquiries</span>
            <div className="flex flex-wrap gap-2">
              {currentAgent.prompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(prompt)}
                  disabled={isTyping}
                  className="rounded-full bg-white border border-slate-200 text-slate-600 hover:text-brand-navy hover:border-brand-gold/50 px-3 py-1.5 text-[10px] text-left transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Input Bar */}
          <div className="p-3 border-t border-slate-200 bg-slate-50 flex gap-2">
            <input
              type="text"
              placeholder={`Ask the ${currentAgent.name}...`}
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !isTyping) handleSend(customInput);
              }}
              disabled={isTyping}
              className="min-w-0 flex-1 rounded-lg border border-slate-205 bg-white px-3 sm:px-4 py-2.5 text-xs text-brand-navy placeholder-slate-400 focus:outline-none focus:border-brand-gold transition-colors disabled:opacity-50"
            />
            <button
              onClick={() => handleSend(customInput)}
              disabled={isTyping || !customInput.trim()}
              className="rounded-lg bg-brand-navy px-4 py-2.5 font-bold text-xs text-white shadow-sm cursor-pointer hover:bg-brand-navy-dark active:scale-[0.98] transition-all disabled:opacity-50 disabled:scale-100 disabled:cursor-not-allowed"
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
