"use client";

import { useState } from "react";
import { Sparkles, Send, Bot, X } from "lucide-react";
import { cn } from "@/lib/utils";

const suggestions = [
  "Show today's bookings",
  "Which service is most popular?",
  "List upcoming sessions",
  "Revenue this month",
];

const mockReplies: Record<string, string> = {
  "Show today's bookings": "You have 12 bookings today. 4 confirmed, 6 pending, 2 completed. Next session is Physiotherapy with Dr. Anika at 2:30 PM.",
  "Which service is most popular?": "Physiotherapy leads with 38% of all sessions, followed by Yoga (24%), Personal Training (21%), and Sports Massage (17%).",
  "List upcoming sessions": "Next 3 sessions: Meera S. - Yoga at 11 AM, Rohan K. - PT at 1 PM, Priya M. - Physio at 2:30 PM.",
  "Revenue this month": "₹2,84,500 revenue this month — up 12% vs last month. Elite memberships contributed ₹1,20,000.",
};

interface Message {
  role: "user" | "ai";
  text: string;
}

export default function AIAssistant({ embedded = false }: { embedded?: boolean }) {
  const [messages, setMessages] = useState<Message[]>([
    { role: "ai", text: "Hi! I'm your Swaasthya OS assistant. Ask me anything about your clinic operations." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setLoading(true);
    setTimeout(() => {
      const reply = mockReplies[text] ?? "I'll look into that for you. (Connect your live API for real-time data.)";
      setMessages((m) => [...m, { role: "ai", text: reply }]);
      setLoading(false);
    }, 800);
  };

  return (
    <div className={cn("flex flex-col rounded-xl border border-[#1E1E2A] bg-[#16161E] overflow-hidden", embedded ? "h-80" : "h-96")}>
      {/* Header */}
      <div className="flex items-center gap-2.5 px-4 py-3 border-b border-[#1E1E2A] bg-gradient-to-r from-sky-500/5 to-blue-600/5">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center">
          <Sparkles className="w-3.5 h-3.5 text-white" />
        </div>
        <div>
          <p className="text-sm font-semibold text-white">AI Assistant</p>
          <p className="text-[10px] text-emerald-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Online
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {messages.map((msg, i) => (
          <div key={i} className={cn("flex gap-2 max-w-[90%]", msg.role === "user" ? "ml-auto flex-row-reverse" : "")}>
            {msg.role === "ai" && (
              <div className="w-6 h-6 rounded-full bg-sky-500/20 flex items-center justify-center shrink-0 mt-0.5">
                <Bot className="w-3.5 h-3.5 text-sky-400" />
              </div>
            )}
            <div className={cn("px-3 py-2 rounded-xl text-xs leading-relaxed",
              msg.role === "ai"
                ? "bg-[#1E1E2A] text-slate-300"
                : "bg-gradient-to-br from-sky-500 to-blue-600 text-white"
            )}>
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-2">
            <div className="w-6 h-6 rounded-full bg-sky-500/20 flex items-center justify-center shrink-0">
              <Bot className="w-3.5 h-3.5 text-sky-400" />
            </div>
            <div className="px-3 py-2 rounded-xl bg-[#1E1E2A] flex items-center gap-1">
              {[0, 1, 2].map((i) => (
                <span key={i} className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Suggestions */}
      {messages.length <= 1 && (
        <div className="px-3 pb-2 flex flex-wrap gap-1.5">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => send(s)}
              className="text-[10px] px-2.5 py-1 rounded-full bg-[#1E1E2A] text-slate-400 hover:text-sky-400 hover:bg-sky-400/10 hover:border-sky-400/20 border border-transparent transition-all"
            >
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
          placeholder="Ask anything…"
          className="flex-1 bg-[#1E1E2A] border border-[#2A2A38] rounded-lg px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-sky-500/50 transition-colors"
        />
        <button
          onClick={() => send(input)}
          disabled={!input.trim() || loading}
          className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center text-white disabled:opacity-40 hover:shadow-[0_0_12px_rgba(14,165,233,0.4)] transition-all"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
