"use client";

import { useState } from "react";
import { Search, Plus, Mail, Phone, Calendar, Award, TrendingUp, Users } from "lucide-react";
import { getInitials, formatDate, cn } from "@/lib/utils";
import Badge from "@/components/ui/Badge";
import type { Customer } from "@/types/database";

const DEMO_CUSTOMERS: Customer[] = [
  { id:"c1", created_at:"2024-01-15T00:00:00Z", name:"Priya Mehta", email:"priya@email.com", phone:"9876543210", membership_type:"elite", membership_expires:"2025-12-31", total_sessions:84, last_visit:"2025-05-18", avatar_url:null, health_notes:"Recovering from ACL surgery" },
  { id:"c2", created_at:"2024-03-20T00:00:00Z", name:"Rohan Kapoor", email:"rohan@email.com", phone:"9876543211", membership_type:"premium", membership_expires:"2025-08-31", total_sessions:42, last_visit:"2025-05-17", avatar_url:null, health_notes:"Lower back pain" },
  { id:"c3", created_at:"2024-06-10T00:00:00Z", name:"Ananya Singh", email:"ananya@email.com", phone:"9876543212", membership_type:"basic", membership_expires:"2025-06-10", total_sessions:18, last_visit:"2025-05-15", avatar_url:null, health_notes:null },
  { id:"c4", created_at:"2024-02-28T00:00:00Z", name:"Karan Johal", email:"karan@email.com", phone:"9876543213", membership_type:"premium", membership_expires:"2025-07-28", total_sessions:67, last_visit:"2025-05-19", avatar_url:null, health_notes:"Athlete — sprint training" },
  { id:"c5", created_at:"2024-11-05T00:00:00Z", name:"Deepika Roy", email:"deepika@email.com", phone:"9876543214", membership_type:"elite", membership_expires:"2025-11-05", total_sessions:102, last_visit:"2025-05-16", avatar_url:null, health_notes:"Chronic knee condition" },
  { id:"c6", created_at:"2025-01-18T00:00:00Z", name:"Amit Verma", email:"amit@email.com", phone:"9876543215", membership_type:"basic", membership_expires:"2025-07-18", total_sessions:9, last_visit:"2025-05-12", avatar_url:null, health_notes:null },
  { id:"c7", created_at:"2025-02-14T00:00:00Z", name:"Sunita Patel", email:"sunita@email.com", phone:"9876543216", membership_type:"premium", membership_expires:"2025-09-14", total_sessions:31, last_visit:"2025-05-14", avatar_url:null, health_notes:"Stress & anxiety management" },
  { id:"c8", created_at:"2024-08-22T00:00:00Z", name:"Rajiv Nair", email:"rajiv@email.com", phone:"9876543217", membership_type:null, membership_expires:null, total_sessions:3, last_visit:"2025-04-30", avatar_url:null, health_notes:null },
];

const membershipColor = {
  elite: "amber" as const,
  premium: "blue" as const,
  basic: "slate" as const,
};

export default function CustomersPage() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Customer | null>(null);
  const [filter, setFilter] = useState<"all" | "elite" | "premium" | "basic">("all");

  const filtered = DEMO_CUSTOMERS.filter((c) => {
    const matchSearch = !search ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || c.membership_type === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="space-y-5 max-w-7xl">
      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Members", value: DEMO_CUSTOMERS.length, icon: Users, color: "text-sky-400 bg-sky-400/10" },
          { label: "Elite Members", value: DEMO_CUSTOMERS.filter(c=>c.membership_type==="elite").length, icon: Award, color: "text-amber-400 bg-amber-400/10" },
          { label: "Active This Week", value: 6, icon: TrendingUp, color: "text-emerald-400 bg-emerald-400/10" },
          { label: "Avg Sessions", value: Math.round(DEMO_CUSTOMERS.reduce((a,c)=>a+c.total_sessions,0)/DEMO_CUSTOMERS.length), icon: Calendar, color: "text-violet-400 bg-violet-400/10" },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="rounded-xl border border-[#1E1E2A] bg-[#16161E] p-4 flex items-center gap-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${color}`}>
              <Icon className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xl font-bold text-white">{value}</p>
              <p className="text-xs text-slate-500">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customers…"
            className="w-full bg-[#16161E] border border-[#1E1E2A] rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-sky-500/50 transition-colors"
          />
        </div>
        <div className="flex gap-2">
          {(["all","elite","premium","basic"] as const).map((m) => (
            <button key={m} onClick={() => setFilter(m)}
              className={cn("px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all border",
                filter===m ? "bg-sky-500/15 text-sky-400 border-sky-500/30" : "bg-[#16161E] text-slate-500 border-[#1E1E2A] hover:text-slate-300"
              )}>
              {m}
            </button>
          ))}
        </div>
        <button className="btn-primary text-xs py-2 px-4 ml-auto sm:ml-0">
          <Plus className="w-3.5 h-3.5" /> Add Customer
        </button>
      </div>

      <div className={cn("grid gap-5", selected ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1")}>
        {/* Customer grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filtered.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelected(selected?.id === c.id ? null : c)}
              className={cn("rounded-xl border bg-[#16161E] p-4 text-left card-hover transition-all",
                selected?.id === c.id ? "border-sky-500/40 bg-sky-500/5" : "border-[#1E1E2A] hover:border-[#2A2A38]"
              )}
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-500/20 to-blue-600/20 flex items-center justify-center text-sm font-bold text-sky-400 shrink-0">
                  {getInitials(c.name)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-semibold truncate">{c.name}</p>
                  <p className="text-slate-500 text-xs truncate">{c.email}</p>
                </div>
                {c.membership_type && (
                  <Badge variant={membershipColor[c.membership_type]} className="capitalize">
                    {c.membership_type}
                  </Badge>
                )}
              </div>
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> {c.total_sessions} sessions
                </span>
                <span>Last: {c.last_visit ? formatDate(c.last_visit) : "N/A"}</span>
              </div>
            </button>
          ))}

          {filtered.length === 0 && (
            <div className="col-span-2 py-14 text-center text-slate-600">
              <Users className="w-10 h-10 mx-auto mb-3 opacity-30" />
              <p className="text-sm">No customers found</p>
            </div>
          )}
        </div>

        {/* Profile panel */}
        {selected && (
          <div className="rounded-xl border border-[#1E1E2A] bg-[#16161E] p-6 animate-fade-in h-fit">
            <div className="flex items-start justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-sky-500/30 to-blue-600/30 flex items-center justify-center text-lg font-bold text-sky-400">
                  {getInitials(selected.name)}
                </div>
                <div>
                  <h3 className="text-white font-bold">{selected.name}</h3>
                  {selected.membership_type && (
                    <Badge variant={membershipColor[selected.membership_type]} className="mt-1 capitalize">
                      {selected.membership_type} Member
                    </Badge>
                  )}
                </div>
              </div>
              <button onClick={() => setSelected(null)} className="text-xs text-slate-500 hover:text-white">Close</button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: Mail, label: "Email", value: selected.email },
                  { icon: Phone, label: "Phone", value: selected.phone },
                  { icon: Calendar, label: "Member Since", value: formatDate(selected.created_at) },
                  { icon: Calendar, label: "Last Visit", value: selected.last_visit ? formatDate(selected.last_visit) : "N/A" },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="bg-[#0F0F14] rounded-lg p-3">
                    <div className="flex items-center gap-1.5 mb-1">
                      <Icon className="w-3 h-3 text-sky-400" />
                      <p className="text-[10px] text-slate-500">{label}</p>
                    </div>
                    <p className="text-white text-xs font-medium truncate">{value}</p>
                  </div>
                ))}
              </div>

              <div className="bg-[#0F0F14] rounded-lg p-3">
                <p className="text-[10px] text-slate-500 mb-1.5">Sessions Progress</p>
                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-[#1E1E2A] rounded-full h-2">
                    <div
                      className="h-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600"
                      style={{ width: `${Math.min((selected.total_sessions / 100) * 100, 100)}%` }}
                    />
                  </div>
                  <span className="text-xs font-bold text-white">{selected.total_sessions}</span>
                </div>
              </div>

              {selected.health_notes && (
                <div className="bg-amber-400/5 border border-amber-400/20 rounded-lg p-3">
                  <p className="text-[10px] text-amber-400 font-semibold mb-1">Health Notes</p>
                  <p className="text-slate-400 text-xs">{selected.health_notes}</p>
                </div>
              )}

              {selected.membership_expires && (
                <div className="bg-[#0F0F14] rounded-lg p-3">
                  <p className="text-[10px] text-slate-500 mb-1">Membership Expires</p>
                  <p className="text-white text-xs font-medium">{formatDate(selected.membership_expires)}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
