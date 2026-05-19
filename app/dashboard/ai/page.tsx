import AIAssistant from "@/components/ui/AIAssistant";
import { Sparkles, TrendingUp, Users, CalendarDays, Zap, AlertTriangle } from "lucide-react";

const INSIGHTS = [
  {
    icon: TrendingUp, severity: "info", accent: "#00D4FF",
    title: "Revenue Trend",
    text: "Revenue up 12% MoM. Physiotherapy is the top driver — consider adding a Wednesday evening slot to capture demand.",
  },
  {
    icon: AlertTriangle, severity: "warn", accent: "#FFB800",
    title: "Churn Risk Detected",
    text: "3 Elite members haven't visited in 14+ days. Automated re-engagement SMS recommended within 48 hours.",
  },
  {
    icon: CalendarDays, severity: "info", accent: "#A78BFA",
    title: "Slot Optimisation",
    text: "Tuesday 2–4 PM has consistent empty slots. A promotional bundle offer could improve utilisation by ~20%.",
  },
  {
    icon: Zap, severity: "action", accent: "#39D353",
    title: "Staff Rebalancing",
    text: "Dr. Meera is at 95% capacity this week. Dr. Anika has 3 free slots — recommend reassigning overflow bookings.",
  },
];

export default function AIPage() {
  return (
    <div className="space-y-5 max-w-5xl">
      <div>
        <div className="flex items-center gap-3 mb-1">
          <div className="w-5 h-5 rounded bg-[#00D4FF]/10 border border-[#00D4FF]/20 flex items-center justify-center">
            <Sparkles className="w-3 h-3 text-[#00D4FF]" />
          </div>
          <h2 className="text-[0.9rem] font-black uppercase tracking-[0.12em] text-white">AI Intelligence</h2>
        </div>
        <p className="text-white/25 text-[0.75rem] pl-8">Operational intelligence powered by Swaasthya OS — live facility data, member analytics, performance metrics.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <AIAssistant />

        <div className="space-y-3">
          <p className="label-athletic text-white/25">Live Insights</p>
          {INSIGHTS.map((ins) => {
            const Icon = ins.icon;
            return (
              <div key={ins.title} className="premium-card rounded-lg p-4"
                style={{ borderColor: `${ins.accent}15` }}>
                <div className="h-px mb-4 opacity-40" style={{ background: `linear-gradient(90deg, ${ins.accent}, transparent)` }} />
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded flex items-center justify-center" style={{ background: `${ins.accent}12`, border: `1px solid ${ins.accent}20` }}>
                    <Icon className="w-3 h-3" style={{ color: ins.accent }} />
                  </div>
                  <span className="text-[0.72rem] font-black uppercase tracking-[0.1em]" style={{ color: ins.accent }}>{ins.title}</span>
                </div>
                <p className="text-white/30 text-[0.72rem] leading-relaxed">{ins.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
