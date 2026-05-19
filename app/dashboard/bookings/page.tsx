"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { formatDate, formatTime, getInitials, cn } from "@/lib/utils";
import { Search, Plus, RefreshCw, CalendarDays, Clock, User, Zap, Bell } from "lucide-react";
import type { Booking } from "@/types/database";

const STATUSES = ["all", "confirmed", "pending", "completed", "cancelled"] as const;

const STATUS_STYLES: Record<string, { dot: string; text: string; bg: string; border: string }> = {
  confirmed: { dot: "bg-[#39D353] shadow-[0_0_6px_rgba(57,211,83,0.8)]",  text: "text-[#39D353]",  bg: "bg-[#39D353]/8",  border: "border-[#39D353]/20" },
  pending:   { dot: "bg-[#FFB800] shadow-[0_0_6px_rgba(255,184,0,0.8)]",  text: "text-[#FFB800]",  bg: "bg-[#FFB800]/8",  border: "border-[#FFB800]/20" },
  cancelled: { dot: "bg-[#FF3B3B] shadow-[0_0_6px_rgba(255,59,59,0.8)]",  text: "text-[#FF3B3B]",  bg: "bg-[#FF3B3B]/8",  border: "border-[#FF3B3B]/20" },
  completed: { dot: "bg-[#00D4FF] shadow-[0_0_6px_rgba(0,212,255,0.8)]",  text: "text-[#00D4FF]",  bg: "bg-[#00D4FF]/8",  border: "border-[#00D4FF]/20" },
};

const DEMO: Booking[] = [
  { id:"b1", created_at:"2025-05-19T06:00:00Z", customer_name:"Priya Mehta",   customer_email:"priya@email.com",   customer_phone:"9876543210", service:"Physiotherapy",    staff_name:"Dr. Anika Sharma", booking_date:"2025-05-19", booking_time:"09:00", status:"confirmed", notes:null },
  { id:"b2", created_at:"2025-05-19T06:00:00Z", customer_name:"Rohan Kapoor",  customer_email:"rohan@email.com",   customer_phone:"9876543211", service:"Personal Training",  staff_name:"Coach Vikram",     booking_date:"2025-05-19", booking_time:"10:00", status:"pending",   notes:"First session" },
  { id:"b3", created_at:"2025-05-19T06:00:00Z", customer_name:"Ananya Singh",  customer_email:"ananya@email.com",  customer_phone:"9876543212", service:"Yoga Therapy",       staff_name:"Priya Nair",       booking_date:"2025-05-19", booking_time:"11:00", status:"confirmed", notes:null },
  { id:"b4", created_at:"2025-05-19T06:00:00Z", customer_name:"Karan Johal",   customer_email:"karan@email.com",   customer_phone:"9876543213", service:"Sports Recovery",    staff_name:"Arjun Patel",      booking_date:"2025-05-19", booking_time:"14:00", status:"completed", notes:null },
  { id:"b5", created_at:"2025-05-19T06:00:00Z", customer_name:"Deepika Roy",   customer_email:"deepika@email.com", customer_phone:"9876543214", service:"Physiotherapy",    staff_name:"Dr. Meera Joshi",  booking_date:"2025-05-19", booking_time:"15:00", status:"pending",   notes:null },
  { id:"b6", created_at:"2025-05-18T06:00:00Z", customer_name:"Amit Verma",    customer_email:"amit@email.com",    customer_phone:"9876543215", service:"Electrotherapy",     staff_name:"Dr. Anika Sharma", booking_date:"2025-05-20", booking_time:"08:00", status:"confirmed", notes:"Knee follow-up" },
  { id:"b7", created_at:"2025-05-18T06:00:00Z", customer_name:"Sunita Patel",  customer_email:"sunita@email.com",  customer_phone:"9876543216", service:"Mental Wellness",    staff_name:"Priya Nair",       booking_date:"2025-05-20", booking_time:"10:00", status:"pending",   notes:null },
  { id:"b8", created_at:"2025-05-18T06:00:00Z", customer_name:"Rajiv Nair",    customer_email:"rajiv@email.com",   customer_phone:"9876543217", service:"Personal Training",  staff_name:"Coach Vikram",     booking_date:"2025-05-18", booking_time:"07:00", status:"cancelled", notes:"Rescheduled" },
];

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>(DEMO);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<typeof STATUSES[number]>("all");
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<Booking | null>(null);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      let q = supabase.from("bookings").select("*").order("booking_date", { ascending: false });
      if (statusFilter !== "all") q = q.eq("status", statusFilter);
      if (search) q = q.ilike("customer_name", `%${search}%`);
      const { data, error } = await q.limit(50);
      if (!error && data && data.length > 0) setBookings(data);
    } catch { /* use demo data */ } finally { setLoading(false); }
  };

  useEffect(() => { fetchBookings(); }, [statusFilter]);

  const filtered = DEMO.filter((b) => {
    const matchS = !search || b.customer_name.toLowerCase().includes(search.toLowerCase()) || b.service.toLowerCase().includes(search.toLowerCase());
    const matchF = statusFilter === "all" || b.status === statusFilter;
    return matchS && matchF;
  });

  const counts = STATUSES.reduce((acc, s) => ({ ...acc, [s]: s === "all" ? DEMO.length : DEMO.filter((b) => b.status === s).length }), {} as Record<string, number>);

  return (
    <div className="space-y-5 max-w-7xl">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-white/25 text-[0.72rem] font-semibold uppercase tracking-wider">{filtered.length} records</p>
        <div className="flex items-center gap-3">
          <button onClick={fetchBookings} className="p-2 rounded border border-[#141414] text-white/20 hover:text-[#00D4FF] hover:border-[#00D4FF]/20 transition-all">
            <RefreshCw className={cn("w-3.5 h-3.5", loading && "animate-spin")} />
          </button>
          <button className="btn-neon py-2 px-4 text-[0.68rem]">
            <Plus className="w-3.5 h-3.5" /> New Booking
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative max-w-xs w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-white/20" />
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search member or service…"
            className="w-full gym-input pl-8 text-[0.75rem]" />
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {STATUSES.map((s) => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={cn("px-3 py-1.5 rounded text-[0.68rem] font-black uppercase tracking-[0.08em] whitespace-nowrap transition-all border",
                statusFilter === s
                  ? "bg-[#00D4FF]/10 text-[#00D4FF] border-[#00D4FF]/20"
                  : "bg-[#0D0D0D] text-white/25 border-[#141414] hover:text-white/50"
              )}>
              {s} <span className="ml-1 opacity-50">{counts[s]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="premium-card rounded-lg overflow-hidden">
        <div className="h-px bg-gradient-to-r from-transparent via-[#00D4FF]/20 to-transparent" />
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#141414]">
                {["Member", "Service", "Specialist", "Date & Time", "Status", ""].map((h) => (
                  <th key={h} className="text-left label-athletic text-white/15 px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0F0F0F]">
              {filtered.map((b) => {
                const s = STATUS_STYLES[b.status] ?? STATUS_STYLES.pending;
                return (
                  <tr key={b.id} className="hover:bg-white/1 transition-colors group">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded bg-[#141414] border border-[#1A1A1A] flex items-center justify-center text-[0.62rem] font-black text-white/30 shrink-0">
                          {getInitials(b.customer_name)}
                        </div>
                        <div>
                          <p className="text-white text-[0.78rem] font-bold">{b.customer_name}</p>
                          <p className="text-white/20 text-[0.62rem]">{b.customer_phone}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-white/35 text-[0.75rem]">{b.service}</td>
                    <td className="px-4 py-3 text-white/25 text-[0.72rem]">{b.staff_name}</td>
                    <td className="px-4 py-3">
                      <p className="text-white/40 text-[0.75rem]">{formatDate(b.booking_date)}</p>
                      <p className="text-white/20 text-[0.62rem]">{formatTime(b.booking_time)}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className={cn("text-[0.6rem] font-black uppercase tracking-[0.08em] px-2 py-0.5 rounded border flex items-center gap-1.5 w-fit", s.text, s.bg, s.border)}>
                        <span className={cn("w-1.5 h-1.5 rounded-full", s.dot)} />
                        {b.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button onClick={() => setSelected(selected?.id === b.id ? null : b)}
                        className="text-[0.62rem] font-bold uppercase tracking-wider text-white/15 hover:text-[#00D4FF] opacity-0 group-hover:opacity-100 transition-all">
                        Details →
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <div className="py-16 text-center">
              <CalendarDays className="w-8 h-8 mx-auto mb-3 text-white/10" />
              <p className="text-white/20 text-sm">No bookings match your filters</p>
            </div>
          )}
        </div>
      </div>

      {/* Detail panel */}
      {selected && (
        <div className="premium-card rounded-lg p-5 animate-fade-in border-[#00D4FF]/10">
          <div className="h-px bg-gradient-to-r from-transparent via-[#00D4FF]/30 to-transparent mb-5" />
          <div className="flex items-start justify-between mb-5">
            <p className="label-athletic text-white/30">Booking Detail</p>
            <button onClick={() => setSelected(null)} className="text-[0.65rem] font-bold uppercase tracking-wider text-white/20 hover:text-white/50">Close</button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: User,        label: "Customer",   value: selected.customer_name },
              { icon: Zap,         label: "Service",    value: selected.service },
              { icon: User,        label: "Specialist", value: selected.staff_name },
              { icon: CalendarDays,label: "Date",       value: formatDate(selected.booking_date) },
              { icon: Clock,       label: "Time",       value: formatTime(selected.booking_time) },
              { icon: Bell,        label: "Status",     value: selected.status },
              { icon: User,        label: "Email",      value: selected.customer_email },
              { icon: User,        label: "Phone",      value: selected.customer_phone },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="bg-[#0D0D0D] rounded border border-[#141414] p-3">
                <div className="flex items-center gap-1.5 mb-1">
                  <Icon className="w-3 h-3 text-[#00D4FF]" />
                  <p className="label-athletic text-white/20">{label}</p>
                </div>
                <p className="text-white/60 text-[0.75rem] font-semibold truncate">{value}</p>
              </div>
            ))}
          </div>
          {selected.notes && (
            <div className="mt-4 p-3 rounded bg-[#0D0D0D] border border-[#141414]">
              <p className="text-[0.68rem] text-white/20 mb-1">Notes</p>
              <p className="text-white/40 text-[0.75rem]">{selected.notes}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
