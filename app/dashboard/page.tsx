import StatCard from "@/components/ui/StatCard";
import AppointmentCard from "@/components/ui/AppointmentCard";
import AIAssistant from "@/components/ui/AIAssistant";
import { Users, CalendarDays, TrendingUp, Clock, ArrowRight, Activity, Zap } from "lucide-react";
import Link from "next/link";
import type { Booking } from "@/types/database";

const todayBookings: Booking[] = [
  { id:"1", created_at:"2025-05-19T06:00:00Z", customer_name:"Priya Mehta",   customer_email:"priya@email.com",   customer_phone:"9876543210", service:"Physiotherapy",    staff_name:"Dr. Anika Sharma", booking_date:"2025-05-19", booking_time:"09:00", status:"confirmed", notes:null },
  { id:"2", created_at:"2025-05-19T06:00:00Z", customer_name:"Rohan Kapoor",  customer_email:"rohan@email.com",   customer_phone:"9876543211", service:"Personal Training",  staff_name:"Coach Vikram",     booking_date:"2025-05-19", booking_time:"10:00", status:"pending",   notes:null },
  { id:"3", created_at:"2025-05-19T06:00:00Z", customer_name:"Ananya Singh",  customer_email:"ananya@email.com",  customer_phone:"9876543212", service:"Yoga Therapy",       staff_name:"Priya Nair",       booking_date:"2025-05-19", booking_time:"11:00", status:"confirmed", notes:null },
  { id:"4", created_at:"2025-05-19T06:00:00Z", customer_name:"Karan Johal",   customer_email:"karan@email.com",   customer_phone:"9876543213", service:"Sports Recovery",    staff_name:"Arjun Patel",      booking_date:"2025-05-19", booking_time:"14:00", status:"completed", notes:null },
  { id:"5", created_at:"2025-05-19T06:00:00Z", customer_name:"Deepika Roy",   customer_email:"deepika@email.com", customer_phone:"9876543214", service:"Physiotherapy",    staff_name:"Dr. Meera Joshi",  booking_date:"2025-05-19", booking_time:"15:00", status:"pending",   notes:null },
];

const recentActivity = [
  { icon: CalendarDays, text: "New booking — Priya Mehta · Physiotherapy",  time: "2 min ago",  color: "text-[#00D4FF]",  bg: "bg-[#00D4FF]/8" },
  { icon: Users,        text: "New member registered — Karan Johal",         time: "15 min ago", color: "text-[#39D353]",  bg: "bg-[#39D353]/8" },
  { icon: Zap,          text: "Booking cancelled — Rahul V. · 3 PM slot",    time: "1 hr ago",   color: "text-[#FF3B3B]",  bg: "bg-[#FF3B3B]/8" },
  { icon: TrendingUp,   text: "Revenue milestone — ₹2.5L this month",        time: "2 hr ago",   color: "text-[#FFB800]",  bg: "bg-[#FFB800]/8" },
];

const weekData = [
  { day: "M", v: 28 }, { day: "T", v: 34 }, { day: "W", v: 31 },
  { day: "T", v: 42 }, { day: "F", v: 38 }, { day: "S", v: 55 }, { day: "S", v: 22 },
];
const maxV = Math.max(...weekData.map((d) => d.v));

const liveStats = [
  { label: "In Session",   value: 4, color: "#39D353" },
  { label: "Waiting",      value: 2, color: "#FFB800" },
  { label: "Today Left",   value: 9, color: "#00D4FF" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-5 max-w-7xl">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="label-athletic text-white/20 mb-1">Monday, 19 May 2025</p>
          <h2 className="text-lg font-black text-white tracking-tight">Good morning, Admin</h2>
        </div>
        <Link href="/dashboard/bookings" className="btn-neon py-2 px-4 text-[0.68rem] hidden sm:inline-flex">
          All Bookings <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      {/* Live status strip */}
      <div className="flex items-center gap-3 p-4 rounded-lg border border-[#141414] bg-[#0D0D0D]">
        <div className="flex items-center gap-2 mr-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#39D353] shadow-[0_0_8px_rgba(57,211,83,0.8)] animate-pulse" />
          <span className="label-athletic text-[#39D353]/70">Live</span>
        </div>
        <div className="h-4 w-px bg-[#1A1A1A]" />
        {liveStats.map((s) => (
          <div key={s.label} className="flex items-center gap-2 px-3">
            <span className="text-xl font-black leading-none" style={{ color: s.color }}>{s.value}</span>
            <span className="label-athletic text-white/20">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard label="Today's Bookings" value="18" change="+12%"  positive icon={CalendarDays} color="blue" sublabel="vs 16 yesterday" />
        <StatCard label="Active Members"   value="2,418" change="+8%" positive icon={Users} color="turf"  sublabel="84 new this month" />
        <StatCard label="Monthly Revenue"  value="₹2.84L" change="+12%" positive icon={TrendingUp} color="gold" sublabel="Target: ₹3L" />
        <StatCard label="Avg Session"      value="52 min" change="+3%" positive icon={Clock} color="blue" sublabel="Optimal range" />
      </div>

      {/* Main content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* Today's sessions */}
        <div className="lg:col-span-2 space-y-3">
          <div className="flex items-center justify-between">
            <p className="label-athletic text-white/30">Today's Sessions</p>
            <Link href="/dashboard/bookings" className="text-[0.65rem] font-bold uppercase tracking-wider text-white/20 hover:text-[#00D4FF] transition-colors flex items-center gap-1">
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-2">
            {todayBookings.map((b) => (
              <AppointmentCard key={b.id} booking={b} showReminder />
            ))}
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-4">
          {/* Weekly bar chart */}
          <div className="premium-card rounded-lg p-5">
            <div className="flex items-center justify-between mb-5">
              <p className="label-athletic text-white/30">This Week</p>
              <span className="text-[0.65rem] font-black text-[#39D353]">↑ 18%</span>
            </div>
            <div className="flex items-end gap-1.5 h-24">
              {weekData.map((d, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                  <div
                    className="w-full rounded-t-sm cursor-pointer group relative transition-colors"
                    style={{
                      height: `${(d.v / maxV) * 100}%`,
                      minHeight: "8px",
                      background: i === 5 ? "#00D4FF" : "rgba(0,212,255,0.12)",
                    }}
                  >
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-[#111] text-white text-[9px] px-1.5 py-0.5 rounded border border-[#1A1A1A] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {d.v}
                    </div>
                  </div>
                  <span className="label-athletic text-white/20 text-[8px]">{d.day}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Activity feed */}
          <div className="premium-card rounded-lg p-5">
            <p className="label-athletic text-white/30 mb-4">Activity Feed</p>
            <div className="space-y-3.5">
              {recentActivity.map((a, i) => {
                const Icon = a.icon;
                return (
                  <div key={i} className="flex items-start gap-3">
                    <div className={`w-6 h-6 rounded flex items-center justify-center shrink-0 ${a.bg}`}>
                      <Icon className={`w-3 h-3 ${a.color}`} />
                    </div>
                    <div>
                      <p className="text-[0.72rem] text-white/40 leading-relaxed">{a.text}</p>
                      <p className="text-[0.62rem] text-white/15 mt-0.5">{a.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* AI */}
      <div>
        <p className="label-athletic text-white/25 mb-3 flex items-center gap-2">
          <Activity className="w-3 h-3 text-[#00D4FF]" />
          AI Intelligence
        </p>
        <AIAssistant embedded />
      </div>
    </div>
  );
}
