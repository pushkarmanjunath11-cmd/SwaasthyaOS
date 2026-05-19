"use client";

import Sidebar from "@/components/layout/Sidebar";
import { Bell, Search } from "lucide-react";
import { usePathname } from "next/navigation";

const titles: Record<string, string> = {
  "/dashboard": "Overview",
  "/dashboard/bookings": "Bookings",
  "/dashboard/customers": "Customers",
  "/dashboard/staff": "Staff Schedule",
  "/dashboard/analytics": "Analytics",
  "/dashboard/ai": "AI Assistant",
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const title = titles[pathname] ?? "Dashboard";

  return (
    <div className="flex h-screen bg-[#0F0F14] overflow-hidden">
      <Sidebar />

      {/* Main content — offset for sidebar */}
      <div className="flex-1 flex flex-col min-w-0 pl-16 md:pl-60 transition-all duration-300">
        {/* Top bar */}
        <header className="h-14 flex items-center justify-between px-5 border-b border-[#1E1E2A] bg-[#0F0F14] shrink-0">
          <h1 className="text-base font-bold text-white">{title}</h1>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 bg-[#16161E] border border-[#1E1E2A] rounded-lg px-3 py-1.5">
              <Search className="w-3.5 h-3.5 text-slate-500" />
              <input
                placeholder="Search…"
                className="bg-transparent text-xs text-white placeholder-slate-600 outline-none w-36"
              />
            </div>
            <button className="relative p-2 rounded-lg hover:bg-[#1E1E2A] transition-colors">
              <Bell className="w-4 h-4 text-slate-400" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-sky-500" />
            </button>
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center text-xs font-bold text-white">
              OS
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-5">
          {children}
        </main>
      </div>
    </div>
  );
}
