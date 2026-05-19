import { cn } from "@/lib/utils";

type Variant = "blue" | "gold" | "green" | "red" | "slate" | "purple";

const variants: Record<Variant, string> = {
  blue:   "text-[#00D4FF] bg-[#00D4FF]/8  border-[#00D4FF]/15",
  gold:   "text-[#FFB800] bg-[#FFB800]/8  border-[#FFB800]/15",
  green:  "text-[#39D353] bg-[#39D353]/8  border-[#39D353]/15",
  red:    "text-[#FF3B3B] bg-[#FF3B3B]/8  border-[#FF3B3B]/15",
  purple: "text-[#A78BFA] bg-[#A78BFA]/8  border-[#A78BFA]/15",
  slate:  "text-white/30 bg-white/4        border-white/8",
};

export default function Badge({
  children, variant = "blue", className,
}: { children: React.ReactNode; variant?: Variant; className?: string }) {
  return (
    <span className={cn("inline-flex items-center px-2 py-0.5 rounded text-[0.6rem] font-black uppercase tracking-[0.1em] border", variants[variant], className)}>
      {children}
    </span>
  );
}
