"use client";

import { useState } from "react";
import { Sparkles, Send, Bot } from "lucide-react";
import { cn } from "@/lib/utils";

const suggestions = [
  "Today's bookings",
  "Most popular service",
  "Revenue this month",
  "Staff utilisation",
];

const mockReplies: Record<string, string> = {
  "Today's bookings": "12 sessions today — 4 confirmed, 6 pending, 2 completed. Next: Physiotherapy with Dr. Anika at 2:30 PM.",
  "Most popular service": "Physiotherapy leads at 38%, followed by Yoga (24%), Personal Training (21%), Sports Recovery (17%).",
  "Revenue this month": "₹2,84,500 this month — up 12% vs last month. Elite memberships contributed ₹1,20,000.",
  "Staff utilisation": "Dr. Meera is at 95% capacity. Dr. Anika has 3 open slots. Consider reassigning overflow bookings.",
};

interface Message { role: "user" | "ai"; text: string; }

export default function AIAssistant({ embedded = false }: { embedded?: boolean }) {
  const [messages, setMessages] = useState<Message[]>([
    { role: "ai", text: "Swaasthya OS Intelligence active. Ask me anything about your facility operations, member data, or performance metrics." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setLoading(true);
    setTimeout(() => {
      const reply = mockReplies[text] ?? "Processing your query against live facility data… (Connect your Supabase instance for real-time responses.)";
      setMessages((m) => [...m, { role: "ai", text: reply }]);
      setLoading(false);
    }, 800);
  };

  return (
    <div className={cn("flex flex-col rounded-lg border border-[#1A1A1A] bg-[#0D0D0D] overflow-hidden", embedded ? "h-80" : "h-96")}>
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-[#141414]">
        <div className="relative w-7 h-7 shrink-0">
          <div className="absolute inset-0 rounded bg-[#00D4FF]/20 blur-sm" />
          <div className="relative w-7 h-7 rounded bg-[#080808] border border-[#00D4FF]/30 flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-[#00D4FF]" />
          </div>
        </div>
        <div>
          <p className="text-[0.72rem] font-black uppercase tracking-[0.15em] text-white">AI Assistant</p>
          <p className="text-[0.6rem] text-[#39D353] flex items-center gap-1 font-semibold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#39D353] shadow-[0_0_6px_rgba(57,211,83,0.8)] animate-pulse" />
            Operational
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {messages.map((msg, i) => (
          <div key={i} className={cn("flex gap-2.5 max-w-[92%]", msg.role === "user" ? "ml-auto flex-row-reverse" : "")}>
            {msg.role === "ai" && (
              <div className="w-5 h-5 rounded bg-[#00D4FF]/10 border border-[#00D4FF]/20 flex items-center justify-center shrink-0 mt-0.5">
                <Bot className="w-3 h-3 text-[#00D4FF]" />
              </div>
            )}
            <div className={cn(
              "px-3 py-2 rounded text-xs leading-relaxed",
              msg.role === "ai"
                ? "bg-[#141414] text-white/60 border border-[#1A1A1A]"
                : "bg-[#00D4FF]/10 text-[#00D4FF] border border-[#00D4FF]/15"
            )}>
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-2.5">
            <div className="w-5 h-5 rounded bg-[#00D4FF]/10 border border-[#00D4FF]/20 flex items-center justify-center shrink-0">
              <Bot className="w-3 h-3 text-[#00D4FF]" />
            </div>
            <div className="px-3 py-2 rounded bg-[#141414] border border-[#1A1A1A] flex items-center gap-1">
              {[0,1,2].map((i) => (
                <span key={i} className="w-1.5 h-1.5 rounded-full bg-[#00D4FF]/60 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Quick suggestions */}
      {messages.length <= 1 && (
        <div className="px-3 pb-2 flex flex-wrap gap-1.5">
          {suggestions.map((s) => (
            <button key={s} onClick={() => send(s)}
              className="text-[0.6rem] font-bold uppercase tracking-wider px-2.5 py-1 rounded border border-[#1A1A1A] text-white/25 hover:text-[#00D4FF] hover:border-[#00D4FF]/20 transition-all">
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="px-3 pb-3 flex items-center gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send(input)}
          placeholder="Ask about operations…"
          className="flex-1 bg-[#111] border border-[#1A1A1A] rounded px-3 py-2 text-[0.75rem] text-white placeholder-white/15 focus:outline-none focus:border-[#00D4FF]/30 transition-colors"
        />
        <button
          onClick={() => send(input)}
          disabled={!input.trim() || loading}
          className="w-8 h-8 rounded bg-[#00D4FF]/10 border border-[#00D4FF]/20 flex items-center justify-center text-[#00D4FF] disabled:opacity-30 hover:bg-[#00D4FF]/20 hover:shadow-[0_0_12px_rgba(0,212,255,0.3)] transition-all"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
