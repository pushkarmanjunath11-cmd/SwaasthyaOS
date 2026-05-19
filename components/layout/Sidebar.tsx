"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, CalendarDays, Users, Clock,
  TrendingUp, Sparkles, Bell, Settings, LogOut,
  ChevronLeft, ChevronRight, Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  {
    group: "Core",
    items: [
      { href: "/dashboard",           label: "Overview",      icon: LayoutDashboard },
      { href: "/dashboard/bookings",  label: "Bookings",      icon: CalendarDays,  badge: 5 },
      { href: "/dashboard/customers", label: "Members",       icon: Users },
      { href: "/dashboard/staff",     label: "Staff",         icon: Clock },
    ],
  },
  {
    group: "Intelligence",
    items: [
      { href: "/dashboard/analytics", label: "Analytics",     icon: TrendingUp },
      { href: "/dashboard/ai",        label: "AI Assistant",  icon: Sparkles },
    ],
  },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <aside className={cn(
      "fixed left-0 top-0 bottom-0 z-40 flex flex-col transition-all duration-300",
      "bg-[#080808] border-r border-[#141414]",
      collapsed ? "w-[56px]" : "w-[220px]"
    )}>

      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-[60px] border-b border-[#141414] shrink-0">
        <div className="relative w-7 h-7 shrink-0">
          <div className="absolute inset-0 rounded bg-[#00D4FF]/20 blur-sm" />
          <div className="relative w-7 h-7 rounded bg-[#080808] border border-[#00D4FF]/40 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-[#00D4FF] shadow-[0_0_8px_rgba(0,212,255,0.8)]" />
          </div>
        </div>
        {!collapsed && (
          <span className="font-black text-white text-[0.7rem] tracking-[0.2em] uppercase whitespace-nowrap">
            Swaasthya <span className="gradient-text">OS</span>
          </span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-5">
        {navItems.map((group) => (
          <div key={group.group}>
            {!collapsed && (
              <p className="label-athletic px-3 mb-2">{group.group}</p>
            )}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2.5 rounded text-[0.75rem] font-semibold uppercase tracking-[0.08em] transition-all relative group",
                        active
                          ? "text-[#00D4FF] bg-[#00D4FF]/8"
                          : "text-white/25 hover:text-white/70 hover:bg-white/3"
                      )}
                    >
                      {active && (
                        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-[#00D4FF] rounded-r-full shadow-[0_0_8px_rgba(0,212,255,0.8)]" />
                      )}
                      <Icon className={cn("w-3.5 h-3.5 shrink-0", active ? "text-[#00D4FF]" : "")} />
                      {!collapsed && <span className="flex-1">{item.label}</span>}
                      {!collapsed && "badge" in item && item.badge && (
                        <span className="text-[9px] font-black bg-[#00D4FF] text-black rounded-full w-4 h-4 flex items-center justify-center">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* AI teaser */}
      {!collapsed && (
        <div className="mx-2 mb-3 p-3 rounded border border-[#00D4FF]/10 bg-[#00D4FF]/4">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-3 h-3 text-[#00D4FF]" />
            <span className="text-[0.65rem] font-black uppercase tracking-[0.15em] text-[#00D4FF]">AI Assistant</span>
          </div>
          <p className="text-[0.65rem] text-white/25 leading-relaxed">Operational intelligence for your facility</p>
          <Link href="/dashboard/ai" className="mt-2 text-[0.65rem] text-[#00D4FF]/70 font-bold uppercase tracking-wider hover:text-[#00D4FF] flex items-center gap-1 transition-colors">
            Open →
          </Link>
        </div>
      )}

      {/* Bottom */}
      <div className="border-t border-[#141414] px-2 py-3 space-y-0.5">
        {[{ icon: Bell, label: "Notifications" }, { icon: Settings, label: "Settings" }, { icon: LogOut, label: "Sign Out" }].map(({ icon: Icon, label }) => (
          <button key={label} className="w-full flex items-center gap-3 px-3 py-2.5 rounded text-white/20 hover:text-white/50 hover:bg-white/3 transition-all text-[0.7rem] font-semibold uppercase tracking-[0.08em]">
            <Icon className="w-3.5 h-3.5 shrink-0" />
            {!collapsed && <span>{label}</span>}
          </button>
        ))}
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-[76px] w-6 h-6 rounded-full bg-[#111] border border-[#242424] flex items-center justify-center text-white/30 hover:text-[#00D4FF] hover:border-[#00D4FF]/30 transition-all shadow-xl"
      >
        {collapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
      </button>
    </aside>
  );
}
