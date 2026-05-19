"use client";

import { useState } from "react";
import { Search, Plus, Mail, Phone, Calendar, Award, TrendingUp, Users } from "lucide-react";
import { getInitials, formatDate, cn } from "@/lib/utils";
import Badge from "@/components/ui/Badge";
import type { Customer } from "@/types/database";

const DEMO: Customer[] = [
  { id:"c1", created_at:"2024-01-15T00:00:00Z", name:"Priya Mehta",    email:"priya@email.com",    phone:"9876543210", membership_type:"elite",   membership_expires:"2025-12-31", total_sessions:84,  last_visit:"2025-05-18", avatar_url:null, health_notes:"ACL recovery — post-surgical rehab" },
  { id:"c2", created_at:"2024-03-20T00:00:00Z", name:"Rohan Kapoor",   email:"rohan@email.com",    phone:"9876543211", membership_type:"premium", membership_expires:"2025-08-31", total_sessions:42,  last_visit:"2025-05-17", avatar_url:null, health_notes:"Chronic lower back pain" },
  { id:"c3", created_at:"2024-06-10T00:00:00Z", name:"Ananya Singh",   email:"ananya@email.com",   phone:"9876543212", membership_type:"basic",   membership_expires:"2025-06-10", total_sessions:18,  last_visit:"2025-05-15", avatar_url:null, health_notes:null },
  { id:"c4", created_at:"2024-02-28T00:00:00Z", name:"Karan Johal",    email:"karan@email.com",    phone:"9876543213", membership_type:"premium", membership_expires:"2025-07-28", total_sessions:67,  last_visit:"2025-05-19", avatar_url:null, health_notes:"Competitive sprinter — peak performance" },
  { id:"c5", created_at:"2024-11-05T00:00:00Z", name:"Deepika Roy",    email:"deepika@email.com",  phone:"9876543214", membership_type:"elite",   membership_expires:"2025-11-05", total_sessions:102, last_visit:"2025-05-16", avatar_url:null, health_notes:"Chronic knee condition" },
  { id:"c6", created_at:"2025-01-18T00:00:00Z", name:"Amit Verma",     email:"amit@email.com",     phone:"9876543215", membership_type:"basic",   membership_expires:"2025-07-18", total_sessions:9,   last_visit:"2025-05-12", avatar_url:null, health_notes:null },
  { id:"c7", created_at:"2025-02-14T00:00:00Z", name:"Sunita Patel",   email:"sunita@email.com",   phone:"9876543216", membership_type:"premium", membership_expires:"2025-09-14", total_sessions:31,  last_visit:"2025-05-14", avatar_url:null, health_notes:"Stress & burnout recovery" },
  { id:"c8", created_at:"2024-08-22T00:00:00Z", name:"Rajiv Nair",     email:"rajiv@email.com",    phone:"9876543217", membership_type:null,      membership_expires:null,         total_sessions:3,   last_visit:"2025-04-30", avatar_url:null, health_notes:null },
];

const memberBadge = { elite: "gold", premium: "blue", basic: "slate" } as const;

export default function CustomersPage() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Customer | null>(null);
  const [filter, setFilter] = useState<"all" | "elite" | "premium" | "basic">("all");

  const filtered = DEMO.filter((c) => {
    const matchS = !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase());
    const matchF = filter === "all" || c.membership_type === filter;
    return matchS && matchF;
  });

  return (
    <div className="space-y-5 max-w-7xl">

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "Total Members",  value: DEMO.length,                                          color: "#00D4FF", icon: Users },
          { label: "Elite Members",  value: DEMO.filter(c=>c.membership_type==="elite").length,   color: "#FFB800", icon: Award },
          { label: "Active / Week",  value: 6,                                                    color: "#39D353", icon: TrendingUp },
          { label: "Avg Sessions",   value: Math.round(DEMO.reduce((a,c)=>a+c.total_sessions,0)/DEMO.length), color: "#A78BFA", icon: Calendar },
        ].map(({ label, value, color, icon: Icon }) => (
          <div key={label} className="premium-card rounded-lg p-4 flex items-center gap-3">
            <div className="w-8 h-8 rounded flex items-center justify-center shrink-0" style={{ background: `${color}12`, border: `1px solid ${color}20` }}>
              <Icon className="w-4 h-4" style={{ color }} />
            </div>
            <div>
              <p className="text-xl font-black text-white leading-none">{value}</p>
              <p className="label-athletic text-white/25 mt-1">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative max-w-xs w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-white/20" />
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search members…" className="w-full gym-input pl-8 text-[0.75rem]" />
        </div>
        <div className="flex gap-1.5">
          {(["all","elite","premium","basic"] as const).map((m) => (
            <button key={m} onClick={() => setFilter(m)}
              className={cn("px-3 py-1.5 rounded text-[0.68rem] font-black uppercase tracking-[0.08em] capitalize transition-all border",
                filter===m ? "bg-[#00D4FF]/10 text-[#00D4FF] border-[#00D4FF]/20" : "bg-[#0D0D0D] text-white/25 border-[#141414] hover:text-white/50"
              )}>
              {m}
            </button>
          ))}
        </div>
        <button className="btn-neon py-2 px-4 text-[0.68rem] ml-auto sm:ml-0">
          <Plus className="w-3.5 h-3.5" /> Add Member
        </button>
      </div>

      <div className={cn("grid gap-5", selected ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1")}>
        {/* Member grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {filtered.map((c) => (
            <button key={c.id} onClick={() => setSelected(selected?.id === c.id ? null : c)}
              className={cn("premium-card rounded-lg p-4 text-left transition-all",
                selected?.id === c.id ? "border-[#00D4FF]/20 bg-[#00D4FF]/4" : ""
              )}>
              <div className="flex items-start gap-3 mb-3">
                <div className="w-9 h-9 rounded bg-[#141414] border border-[#1A1A1A] flex items-center justify-center text-[0.72rem] font-black text-white/30 shrink-0">
                  {getInitials(c.name)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-[0.82rem] font-bold truncate">{c.name}</p>
                  <p className="text-white/20 text-[0.65rem] truncate">{c.email}</p>
                </div>
                {c.membership_type && (
                  <Badge variant={memberBadge[c.membership_type]} className="capitalize">{c.membership_type}</Badge>
                )}
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[0.65rem] text-white/25">
                  <Calendar className="w-2.5 h-2.5" /> {c.total_sessions} sessions
                </span>
                <span className="text-[0.62rem] text-white/15">
                  {c.last_visit ? formatDate(c.last_visit) : "—"}
                </span>
              </div>
            </button>
          ))}

          {filtered.length === 0 && (
            <div className="col-span-2 py-14 text-center">
              <Users className="w-8 h-8 mx-auto mb-3 text-white/10" />
              <p className="text-white/20 text-sm">No members found</p>
            </div>
          )}
        </div>

        {/* Profile */}
        {selected && (
          <div className="premium-card rounded-lg overflow-hidden animate-fade-in h-fit">
            <div className="h-px bg-gradient-to-r from-transparent via-[#FFB800]/30 to-transparent" />
            <div className="p-6">
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded bg-[#141414] border border-[#1A1A1A] flex items-center justify-center text-base font-black text-white/30">
                    {getInitials(selected.name)}
                  </div>
                  <div>
                    <h3 className="text-white font-black text-sm">{selected.name}</h3>
                    {selected.membership_type && (
                      <Badge variant={memberBadge[selected.membership_type]} className="mt-1 capitalize">{selected.membership_type} Member</Badge>
                    )}
                  </div>
                </div>
                <button onClick={() => setSelected(null)} className="text-[0.65rem] font-bold uppercase tracking-wider text-white/20 hover:text-white/50">Close</button>
              </div>

              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { icon: Mail,     label: "Email",        value: selected.email },
                    { icon: Phone,    label: "Phone",        value: selected.phone },
                    { icon: Calendar, label: "Member Since", value: formatDate(selected.created_at) },
                    { icon: Calendar, label: "Last Visit",   value: selected.last_visit ? formatDate(selected.last_visit) : "—" },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="bg-[#0D0D0D] rounded border border-[#141414] p-3">
                      <div className="flex items-center gap-1.5 mb-1">
                        <Icon className="w-2.5 h-2.5 text-[#00D4FF]" />
                        <p className="label-athletic text-white/20">{label}</p>
                      </div>
                      <p className="text-white/50 text-[0.72rem] font-semibold truncate">{value}</p>
                    </div>
                  ))}
                </div>

                {/* Sessions bar */}
                <div className="bg-[#0D0D0D] rounded border border-[#141414] p-3">
                  <div className="flex items-center justify-between mb-2">
                    <p className="label-athletic text-white/20">Sessions Completed</p>
                    <span className="text-white font-black text-sm">{selected.total_sessions}</span>
                  </div>
                  <div className="h-1.5 bg-[#141414] rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-[#00D4FF] to-[#0099BB] transition-all"
                      style={{ width: `${Math.min((selected.total_sessions / 100) * 100, 100)}%` }} />
                  </div>
                </div>

                {selected.health_notes && (
                  <div className="bg-[#FFB800]/4 border border-[#FFB800]/15 rounded p-3">
                    <p className="label-athletic text-[#FFB800]/60 mb-1">Health Notes</p>
                    <p className="text-white/35 text-[0.72rem] leading-relaxed">{selected.health_notes}</p>
                  </div>
                )}

                {selected.membership_expires && (
                  <div className="bg-[#0D0D0D] rounded border border-[#141414] p-3">
                    <p className="label-athletic text-white/20 mb-1">Membership Expires</p>
                    <p className="text-white/50 text-[0.75rem] font-bold">{formatDate(selected.membership_expires)}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
