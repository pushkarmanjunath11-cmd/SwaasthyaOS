"use client";

import Sidebar from "@/components/layout/Sidebar";
import { Bell, Search } from "lucide-react";
import { usePathname } from "next/navigation";

const titles: Record<string, string> = {
  "/dashboard":            "Overview",
  "/dashboard/bookings":   "Bookings",
  "/dashboard/customers":  "Members",
  "/dashboard/staff":      "Staff Schedule",
  "/dashboard/analytics":  "Analytics",
  "/dashboard/ai":         "AI Assistant",
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const title = titles[pathname] ?? "Dashboard";

  return (
    <div className="flex h-screen bg-[#080808] overflow-hidden">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0 pl-[56px] md:pl-[220px] transition-all duration-300">
        {/* Top bar */}
        <header className="h-[60px] flex items-center justify-between px-5 border-b border-[#141414] bg-[#080808] shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-px h-5 bg-[#00D4FF]/40" />
            <h1 className="text-[0.78rem] font-black uppercase tracking-[0.15em] text-white">{title}</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 bg-[#0D0D0D] border border-[#141414] rounded px-3 py-1.5">
              <Search className="w-3 h-3 text-white/20" />
              <input placeholder="Search…" className="bg-transparent text-[0.72rem] text-white placeholder-white/15 outline-none w-32" />
            </div>
            <button className="relative p-2 rounded hover:bg-[#111] transition-colors group">
              <Bell className="w-3.5 h-3.5 text-white/25 group-hover:text-white/50 transition-colors" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#00D4FF] shadow-[0_0_6px_rgba(0,212,255,0.8)]" />
            </button>
            <div className="w-7 h-7 rounded bg-[#00D4FF]/10 border border-[#00D4FF]/20 flex items-center justify-center text-[0.6rem] font-black text-[#00D4FF]">
              OS
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-5 dashboard-bg">
          {children}
        </main>
      </div>
    </div>
  );
}
