import { cn } from "@/lib/utils";

type Variant = "blue" | "green" | "amber" | "red" | "purple" | "slate";

const variants: Record<Variant, string> = {
  blue: "text-sky-400 bg-sky-400/10 border-sky-400/20",
  green: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  amber: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  red: "text-red-400 bg-red-400/10 border-red-400/20",
  purple: "text-violet-400 bg-violet-400/10 border-violet-400/20",
  slate: "text-slate-400 bg-slate-400/10 border-slate-400/20",
};

export default function Badge({
  children,
  variant = "blue",
  className,
}: {
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border", variants[variant], className)}>
      {children}
    </span>
  );
}
