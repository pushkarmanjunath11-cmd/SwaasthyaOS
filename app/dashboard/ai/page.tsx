import AIAssistant from "@/components/ui/AIAssistant";
import { Sparkles, TrendingUp, Users, CalendarDays, Zap } from "lucide-react";

const INSIGHTS = [
  { icon: TrendingUp, title: "Revenue Trend", text: "Revenue is up 12% this month. Physiotherapy sessions are the biggest driver — consider adding an evening slot on Wednesdays.", color: "sky" },
  { icon: Users, title: "Churn Risk", text: "3 elite members haven't visited in 2+ weeks. Suggest sending a personalised re-engagement message.", color: "amber" },
  { icon: CalendarDays, title: "Booking Optimisation", text: "Tuesday 2–4 PM consistently has empty slots. A promotional offer during this window could increase utilisation by ~20%.", color: "violet" },
  { icon: Zap, title: "Staff Utilisation", text: "Dr. Meera is at 95% capacity this week. Consider assigning overflow to Dr. Anika who has 3 free slots.", color: "emerald" },
];

const colorMap: Record<string, string> = {
  sky:     "bg-sky-500/10 border-sky-500/20 text-sky-400",
  amber:   "bg-amber-500/10 border-amber-500/20 text-amber-400",
  violet:  "bg-violet-500/10 border-violet-500/20 text-violet-400",
  emerald: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
};

export default function AIPage() {
  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-sky-400" />
          AI Assistant
        </h2>
        <p className="text-slate-500 text-sm mt-1">Powered by Swaasthya OS intelligence — ask about bookings, revenue, staff, or member health.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div>
          <AIAssistant />
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-white">AI Insights</h3>
          {INSIGHTS.map((ins) => {
            const Icon = ins.icon;
            return (
              <div key={ins.title} className={`rounded-xl border p-4 ${colorMap[ins.color]}`}>
                <div className="flex items-center gap-2 mb-1.5">
                  <Icon className="w-4 h-4" />
                  <span className="text-xs font-semibold">{ins.title}</span>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed">{ins.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
