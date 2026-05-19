import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  change?: string;
  positive?: boolean;
  icon: LucideIcon;
  color?: "blue" | "green" | "amber" | "purple";
}

const colorMap = {
  blue: {
    icon: "text-sky-400",
    bg: "bg-sky-400/10",
    glow: "shadow-[0_0_20px_rgba(14,165,233,0.1)]",
    border: "border-sky-500/15",
  },
  green: {
    icon: "text-emerald-400",
    bg: "bg-emerald-400/10",
    glow: "shadow-[0_0_20px_rgba(52,211,153,0.1)]",
    border: "border-emerald-500/15",
  },
  amber: {
    icon: "text-amber-400",
    bg: "bg-amber-400/10",
    glow: "shadow-[0_0_20px_rgba(251,191,36,0.1)]",
    border: "border-amber-500/15",
  },
  purple: {
    icon: "text-violet-400",
    bg: "bg-violet-400/10",
    glow: "shadow-[0_0_20px_rgba(167,139,250,0.1)]",
    border: "border-violet-500/15",
  },
};

export default function StatCard({ label, value, change, positive, icon: Icon, color = "blue" }: StatCardProps) {
  const colors = colorMap[color];
  return (
    <div className={cn("rounded-xl p-5 border bg-[#16161E] card-hover", colors.glow, colors.border)}>
      <div className="flex items-start justify-between mb-4">
        <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", colors.bg)}>
          <Icon className={cn("w-5 h-5", colors.icon)} />
        </div>
        {change && (
          <span className={cn("text-xs font-medium px-2 py-0.5 rounded-full", positive ? "text-emerald-400 bg-emerald-400/10" : "text-red-400 bg-red-400/10")}>
            {change}
          </span>
        )}
      </div>
      <p className="text-2xl font-bold text-white mb-1">{value}</p>
      <p className="text-sm text-slate-500">{label}</p>
    </div>
  );
}
