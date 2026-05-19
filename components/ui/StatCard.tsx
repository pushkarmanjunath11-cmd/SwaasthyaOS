import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  change?: string;
  positive?: boolean;
  icon: LucideIcon;
  color?: "blue" | "gold" | "turf" | "red";
  sublabel?: string;
}

const colorMap = {
  blue: {
    icon:   "text-[#00D4FF]",
    iconBg: "bg-[#00D4FF]/10 border border-[#00D4FF]/15",
    glow:   "shadow-[0_0_30px_rgba(0,212,255,0.08)]",
    accent: "#00D4FF",
    change: "text-[#00D4FF] bg-[#00D4FF]/8",
  },
  gold: {
    icon:   "text-[#FFB800]",
    iconBg: "bg-[#FFB800]/10 border border-[#FFB800]/15",
    glow:   "shadow-[0_0_30px_rgba(255,184,0,0.08)]",
    accent: "#FFB800",
    change: "text-[#FFB800] bg-[#FFB800]/8",
  },
  turf: {
    icon:   "text-[#39D353]",
    iconBg: "bg-[#39D353]/10 border border-[#39D353]/15",
    glow:   "shadow-[0_0_30px_rgba(57,211,83,0.08)]",
    accent: "#39D353",
    change: "text-[#39D353] bg-[#39D353]/8",
  },
  red: {
    icon:   "text-[#FF3B3B]",
    iconBg: "bg-[#FF3B3B]/10 border border-[#FF3B3B]/15",
    glow:   "shadow-[0_0_30px_rgba(255,59,59,0.08)]",
    accent: "#FF3B3B",
    change: "text-[#FF3B3B] bg-[#FF3B3B]/8",
  },
};

export default function StatCard({ label, value, change, positive, icon: Icon, color = "blue", sublabel }: StatCardProps) {
  const c = colorMap[color];
  return (
    <div className={cn("premium-card rounded-lg p-5 group", c.glow)}>
      <div className="flex items-start justify-between mb-5">
        <div className={cn("w-9 h-9 rounded flex items-center justify-center", c.iconBg)}>
          <Icon className={cn("w-4 h-4", c.icon)} />
        </div>
        {change && (
          <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider", positive ? "text-[#39D353] bg-[#39D353]/8" : "text-[#FF3B3B] bg-[#FF3B3B]/8")}>
            {change}
          </span>
        )}
      </div>
      <p className="text-[1.8rem] font-black text-white leading-none tracking-tighter mb-1.5">{value}</p>
      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-white/30">{label}</p>
      {sublabel && <p className="text-[0.65rem] text-white/15 mt-1">{sublabel}</p>}
    </div>
  );
}
