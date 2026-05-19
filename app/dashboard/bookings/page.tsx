"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { formatDate, formatTime, STATUS_COLORS, getInitials } from "@/lib/utils";
import { Search, Filter, Plus, RefreshCw, CalendarDays, Clock, User, Stethoscope, Bell, ChevronDown } from "lucide-react";
import type { Booking } from "@/types/database";
import { cn } from "@/lib/utils";

const STATUSES = ["all", "confirmed", "pending", "completed", "cancelled"] as const;

const DEMO_BOOKINGS: Booking[] = [
  { id:"b1", created_at:"2025-05-19T06:00:00Z", customer_name:"Priya Mehta", customer_email:"priya@email.com", customer_phone:"9876543210", service:"Physiotherapy", staff_name:"Dr. Anika Sharma", booking_date:"2025-05-19", booking_time:"09:00", status:"confirmed", notes:null },
  { id:"b2", created_at:"2025-05-19T06:00:00Z", customer_name:"Rohan Kapoor", customer_email:"rohan@email.com", customer_phone:"9876543211", service:"Personal Training", staff_name:"Coach Vikram", booking_date:"2025-05-19", booking_time:"10:00", status:"pending", notes:"First session" },
  { id:"b3", created_at:"2025-05-19T06:00:00Z", customer_name:"Ananya Singh", customer_email:"ananya@email.com", customer_phone:"9876543212", service:"Yoga Therapy", staff_name:"Priya Nair", booking_date:"2025-05-19", booking_time:"11:00", status:"confirmed", notes:null },
  { id:"b4", created_at:"2025-05-19T06:00:00Z", customer_name:"Karan Johal", customer_email:"karan@email.com", customer_phone:"9876543213", service:"Sports Recovery", staff_name:"Arjun Patel", booking_date:"2025-05-19", booking_time:"14:00", status:"completed", notes:null },
  { id:"b5", created_at:"2025-05-19T06:00:00Z", customer_name:"Deepika Roy", customer_email:"deepika@email.com", customer_phone:"9876543214", service:"Physiotherapy", staff_name:"Dr. Meera Joshi", booking_date:"2025-05-19", booking_time:"15:00", status:"pending", notes:null },
  { id:"b6", created_at:"2025-05-18T06:00:00Z", customer_name:"Amit Verma", customer_email:"amit@email.com", customer_phone:"9876543215", service:"Electrotherapy", staff_name:"Dr. Anika Sharma", booking_date:"2025-05-20", booking_time:"08:00", status:"confirmed", notes:"Knee injury follow-up" },
  { id:"b7", created_at:"2025-05-18T06:00:00Z", customer_name:"Sunita Patel", customer_email:"sunita@email.com", customer_phone:"9876543216", service:"Mental Wellness", staff_name:"Priya Nair", booking_date:"2025-05-20", booking_time:"10:00", status:"pending", notes:null },
  { id:"b8", created_at:"2025-05-18T06:00:00Z", customer_name:"Rajiv Nair", customer_email:"rajiv@email.com", customer_phone:"9876543217", service:"Personal Training", staff_name:"Coach Vikram", booking_date:"2025-05-18", booking_time:"07:00", status:"cancelled", notes:"Rescheduled" },
];

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>(DEMO_BOOKINGS);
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
    } catch {
      // fallback to demo data
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBookings(); }, [statusFilter]);

  const filtered = bookings.filter((b) => {
    const matchSearch = !search || b.customer_name.toLowerCase().includes(search.toLowerCase()) || b.service.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || b.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const counts = {
    all: bookings.length,
    confirmed: bookings.filter((b) => b.status === "confirmed").length,
    pending: bookings.filter((b) => b.status === "pending").length,
    completed: bookings.filter((b) => b.status === "completed").length,
    cancelled: bookings.filter((b) => b.status === "cancelled").length,
  };

  return (
    <div className="space-y-5 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-slate-500 text-sm">{filtered.length} bookings found</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={fetchBookings} className="p-2 rounded-lg border border-[#1E1E2A] text-slate-400 hover:text-white hover:border-sky-500/30 transition-all">
            <RefreshCw className={cn("w-4 h-4", loading && "animate-spin")} />
          </button>
          <button className="btn-primary text-xs py-2 px-4">
            <Plus className="w-3.5 h-3.5" /> New Booking
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or service…"
            className="w-full bg-[#16161E] border border-[#1E1E2A] rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-sky-500/50 transition-colors"
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {STATUSES.map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={cn("px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all border",
                statusFilter === s
                  ? "bg-sky-500/15 text-sky-400 border-sky-500/30"
                  : "bg-[#16161E] text-slate-500 border-[#1E1E2A] hover:text-slate-300"
              )}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
              <span className="ml-1.5 text-[10px] opacity-70">{counts[s]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-[#1E1E2A] bg-[#16161E] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#1E1E2A]">
                {["Customer", "Service", "Specialist", "Date & Time", "Status", ""].map((h) => (
                  <th key={h} className="text-left text-[10px] font-semibold text-slate-500 uppercase tracking-wider px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E1E2A]">
              {filtered.map((b) => (
                <tr key={b.id} className="hover:bg-white/2 transition-colors group">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-sky-500/20 to-blue-600/20 flex items-center justify-center text-[10px] font-bold text-sky-400 shrink-0">
                        {getInitials(b.customer_name)}
                      </div>
                      <div>
                        <p className="text-white text-xs font-medium">{b.customer_name}</p>
                        <p className="text-slate-600 text-[10px]">{b.customer_phone}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-300 text-xs">{b.service}</td>
                  <td className="px-4 py-3 text-slate-400 text-xs">{b.staff_name}</td>
                  <td className="px-4 py-3">
                    <p className="text-slate-300 text-xs">{formatDate(b.booking_date)}</p>
                    <p className="text-slate-500 text-[10px]">{formatTime(b.booking_time)}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-full border", STATUS_COLORS[b.status])}>
                      {b.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => setSelected(selected?.id === b.id ? null : b)}
                      className="text-[10px] text-slate-500 hover:text-sky-400 transition-colors opacity-0 group-hover:opacity-100"
                    >
                      Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <div className="py-16 text-center text-slate-600">
              <CalendarDays className="w-10 h-10 mx-auto mb-3 opacity-30" />
              <p className="text-sm">No bookings match your filters</p>
            </div>
          )}
        </div>
      </div>

      {/* Detail panel */}
      {selected && (
        <div className="rounded-xl border border-sky-500/20 bg-[#16161E] p-5 animate-fade-in">
          <div className="flex items-start justify-between mb-4">
            <h3 className="text-white font-semibold text-sm">Booking Details</h3>
            <button onClick={() => setSelected(null)} className="text-slate-500 hover:text-white text-xs">Close</button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            {[
              { icon: User, label: "Customer", value: selected.customer_name },
              { icon: Stethoscope, label: "Service", value: selected.service },
              { icon: User, label: "Specialist", value: selected.staff_name },
              { icon: CalendarDays, label: "Date", value: formatDate(selected.booking_date) },
              { icon: Clock, label: "Time", value: formatTime(selected.booking_time) },
              { icon: Bell, label: "Status", value: selected.status },
              { icon: User, label: "Email", value: selected.customer_email },
              { icon: User, label: "Phone", value: selected.customer_phone },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-2">
                <Icon className="w-3.5 h-3.5 text-sky-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-slate-500">{label}</p>
                  <p className="text-white font-medium">{value}</p>
                </div>
              </div>
            ))}
          </div>
          {selected.notes && (
            <div className="mt-4 p-3 rounded-lg bg-[#1E1E2A] text-xs text-slate-400">
              <span className="text-slate-500">Notes: </span>{selected.notes}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
