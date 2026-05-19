import StatCard from "@/components/ui/StatCard";
import AppointmentCard from "@/components/ui/AppointmentCard";
import AIAssistant from "@/components/ui/AIAssistant";
import {
  Users, CalendarDays, TrendingUp, Clock,
  ArrowRight, Activity, AlertCircle,
} from "lucide-react";
import Link from "next/link";
import type { Booking } from "@/types/database";

const todayBookings: Booking[] = [
  { id: "1", created_at: "2025-05-19T06:00:00Z", customer_name: "Priya Mehta", customer_email: "priya@email.com", customer_phone: "9876543210", service: "Physiotherapy", staff_name: "Dr. Anika Sharma", booking_date: "2025-05-19", booking_time: "09:00", status: "confirmed", notes: null },
  { id: "2", created_at: "2025-05-19T06:00:00Z", customer_name: "Rohan Kapoor", customer_email: "rohan@email.com", customer_phone: "9876543211", service: "Personal Training", staff_name: "Coach Vikram", booking_date: "2025-05-19", booking_time: "10:00", status: "pending", notes: null },
  { id: "3", created_at: "2025-05-19T06:00:00Z", customer_name: "Ananya Singh", customer_email: "ananya@email.com", customer_phone: "9876543212", service: "Yoga Therapy", staff_name: "Priya Nair", booking_date: "2025-05-19", booking_time: "11:00", status: "confirmed", notes: null },
  { id: "4", created_at: "2025-05-19T06:00:00Z", customer_name: "Karan Johal", customer_email: "karan@email.com", customer_phone: "9876543213", service: "Sports Recovery", staff_name: "Arjun Patel", booking_date: "2025-05-19", booking_time: "14:00", status: "completed", notes: null },
  { id: "5", created_at: "2025-05-19T06:00:00Z", customer_name: "Deepika Roy", customer_email: "deepika@email.com", customer_phone: "9876543214", service: "Physiotherapy", staff_name: "Dr. Meera Joshi", booking_date: "2025-05-19", booking_time: "15:00", status: "pending", notes: null },
];

const recentActivity = [
  { icon: CalendarDays, text: "New booking: Priya Mehta — Physiotherapy", time: "2 min ago", color: "text-sky-400 bg-sky-400/10" },
  { icon: Users, text: "New member registered: Karan Johal", time: "15 min ago", color: "text-emerald-400 bg-emerald-400/10" },
  { icon: AlertCircle, text: "Booking cancelled: Rahul V. — 3 PM slot", time: "1 hr ago", color: "text-red-400 bg-red-400/10" },
  { icon: TrendingUp, text: "Revenue milestone: ₹2.5L this month", time: "2 hr ago", color: "text-amber-400 bg-amber-400/10" },
];

const weekActivity = [
  { day: "Mon", sessions: 28, revenue: 35000 },
  { day: "Tue", sessions: 34, revenue: 42000 },
  { day: "Wed", sessions: 31, revenue: 39000 },
  { day: "Thu", sessions: 42, revenue: 52000 },
  { day: "Fri", sessions: 38, revenue: 47000 },
  { day: "Sat", sessions: 55, revenue: 68000 },
  { day: "Sun", sessions: 22, revenue: 27000 },
];

const maxSessions = Math.max(...weekActivity.map((d) => d.sessions));

export default function DashboardPage() {
  return (
    <div className="space-y-6 max-w-7xl">
      {/* Welcome */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-white">Good morning, Admin 👋</h2>
          <p className="text-slate-500 text-sm">Monday, 19 May 2025 — Here's what's happening today</p>
        </div>
        <Link href="/dashboard/bookings" className="btn-primary text-xs py-2 px-4 hidden sm:inline-flex">
          View All Bookings <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Today's Bookings" value="18" change="+12%" positive icon={CalendarDays} color="blue" />
        <StatCard label="Active Members" value="2,418" change="+8%" positive icon={Users} color="green" />
        <StatCard label="Monthly Revenue" value="₹2.84L" change="+12%" positive icon={TrendingUp} color="amber" />
        <StatCard label="Avg Session Time" value="52 min" change="+3%" positive icon={Clock} color="purple" />
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* Today's sessions */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white">Today's Sessions</h3>
            <Link href="/dashboard/bookings" className="text-xs text-sky-400 hover:text-sky-300 flex items-center gap-1">
              See all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-2.5">
            {todayBookings.map((b) => (
              <AppointmentCard key={b.id} booking={b} showReminder />
            ))}
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-5">
          {/* Weekly chart */}
          <div className="rounded-xl border border-[#1E1E2A] bg-[#16161E] p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-white">This Week</h3>
              <span className="text-xs text-emerald-400 font-medium">+18% vs last</span>
            </div>
            <div className="flex items-end gap-1.5 h-28">
              {weekActivity.map((d) => (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className="w-full rounded-t-sm bg-sky-500/20 hover:bg-sky-500/40 transition-colors cursor-pointer relative group"
                    style={{ height: `${(d.sessions / maxSessions) * 100}%`, minHeight: "8px" }}
                  >
                    <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#1E1E2A] text-white text-[9px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {d.sessions} sessions
                    </div>
                  </div>
                  <span className="text-[9px] text-slate-600">{d.day}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Activity feed */}
          <div className="rounded-xl border border-[#1E1E2A] bg-[#16161E] p-5">
            <h3 className="text-sm font-bold text-white mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {recentActivity.map((a, i) => {
                const Icon = a.icon;
                return (
                  <div key={i} className="flex items-start gap-3">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${a.color}`}>
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-slate-300 leading-relaxed">{a.text}</p>
                      <p className="text-[10px] text-slate-600 mt-0.5">{a.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* AI Assistant */}
      <div>
        <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
          <Activity className="w-4 h-4 text-sky-400" />
          AI Assistant
        </h3>
        <AIAssistant embedded />
      </div>
    </div>
  );
}
