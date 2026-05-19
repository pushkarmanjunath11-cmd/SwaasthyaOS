"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  LayoutDashboard,
  CalendarDays,
  Users,
  Clock,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Bell,
  Settings,
  LogOut,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  {
    group: "Main",
    items: [
      { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
      { href: "/dashboard/bookings", label: "Bookings", icon: CalendarDays, badge: 5 },
      { href: "/dashboard/customers", label: "Customers", icon: Users },
      { href: "/dashboard/staff", label: "Staff Schedule", icon: Clock },
    ],
  },
  {
    group: "Analytics",
    items: [
      { href: "/dashboard/analytics", label: "Reports", icon: TrendingUp },
      { href: "/dashboard/ai", label: "AI Assistant", icon: Sparkles },
    ],
  },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 bottom-0 z-40 flex flex-col transition-all duration-300 border-r border-[#1E1E2A]",
        "bg-[#0F0F14]",
        collapsed ? "w-16" : "w-60"
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-[#1E1E2A] shrink-0">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(14,165,233,0.4)]">
          <Activity className="w-4 h-4 text-white" />
        </div>
        {!collapsed && (
          <span className="font-bold text-white text-sm tracking-wide whitespace-nowrap overflow-hidden">
            SWAASTHYA<span className="gradient-text"> OS</span>
          </span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-6">
        {navItems.map((group) => (
          <div key={group.group}>
            {!collapsed && (
              <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-600 px-3 mb-2">
                {group.group}
              </p>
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
                        "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group relative",
                        active
                          ? "bg-sky-500/15 text-sky-400 border border-sky-500/20"
                          : "text-slate-500 hover:text-slate-200 hover:bg-white/5"
                      )}
                    >
                      <Icon className={cn("w-4 h-4 shrink-0", active ? "text-sky-400" : "group-hover:text-slate-300")} />
                      {!collapsed && (
                        <span className="flex-1 whitespace-nowrap">{item.label}</span>
                      )}
                      {!collapsed && "badge" in item && item.badge && (
                        <span className="text-[10px] font-bold bg-sky-500 text-white rounded-full w-4 h-4 flex items-center justify-center">
                          {item.badge}
                        </span>
                      )}
                      {collapsed && active && (
                        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-sky-400 rounded-r-full" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* AI Assistant teaser */}
      {!collapsed && (
        <div className="mx-2 mb-3 p-3 rounded-xl bg-gradient-to-br from-sky-500/10 to-blue-600/10 border border-sky-500/20">
          <div className="flex items-center gap-2 mb-1.5">
            <Sparkles className="w-3.5 h-3.5 text-sky-400" />
            <span className="text-xs font-semibold text-sky-400">AI Assistant</span>
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Ask anything about your clinic operations
          </p>
          <Link href="/dashboard/ai" className="mt-2 text-[11px] text-sky-400 font-medium hover:text-sky-300 flex items-center gap-1">
            Open chat →
          </Link>
        </div>
      )}

      {/* Bottom actions */}
      <div className="border-t border-[#1E1E2A] px-2 py-3 space-y-0.5">
        {[
          { icon: Bell, label: "Notifications" },
          { icon: Settings, label: "Settings" },
          { icon: LogOut, label: "Sign Out" },
        ].map(({ icon: Icon, label }) => (
          <button
            key={label}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-500 hover:text-slate-200 hover:bg-white/5 transition-all"
          >
            <Icon className="w-4 h-4 shrink-0" />
            {!collapsed && <span>{label}</span>}
          </button>
        ))}
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-[#1E1E2A] border border-[#2A2A38] flex items-center justify-center text-slate-400 hover:text-white hover:border-sky-500/50 transition-all"
      >
        {collapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
      </button>
    </aside>
  );
}
