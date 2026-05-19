"use client";

import { useState } from "react";
import { CheckCircle2, XCircle, Calendar, ChevronLeft, ChevronRight, Phone, Mail } from "lucide-react";
import { cn, getInitials } from "@/lib/utils";
import Badge from "@/components/ui/Badge";

const STAFF = [
  { id:"s1", name:"Dr. Anika Sharma",  role:"Physiotherapist",  email:"anika@swaasthya.com",  phone:"9876540001", specialization:["Ortho Physio","Sports Rehab","Manual Therapy"], accent:"#00D4FF", dot:"bg-[#00D4FF]", active:true },
  { id:"s2", name:"Coach Vikram",       role:"Personal Trainer",  email:"vikram@swaasthya.com", phone:"9876540002", specialization:["Strength","Conditioning","HIIT"],              accent:"#FFB800", dot:"bg-[#FFB800]", active:true },
  { id:"s3", name:"Priya Nair",         role:"Yoga Therapist",    email:"priya@swaasthya.com",  phone:"9876540003", specialization:["Hatha Yoga","Therapeutic","Pranayama"],        accent:"#A78BFA", dot:"bg-[#A78BFA]", active:true },
  { id:"s4", name:"Dr. Meera Joshi",   role:"Physiotherapist",  email:"meera@swaasthya.com",  phone:"9876540004", specialization:["Neuro Physio","Pelvic Floor","Electrotherapy"], accent:"#FF3B3B", dot:"bg-[#FF3B3B]", active:true },
  { id:"s5", name:"Arjun Patel",        role:"Sports Therapist",  email:"arjun@swaasthya.com",  phone:"9876540005", specialization:["Sports Massage","Cupping","Recovery"],         accent:"#39D353", dot:"bg-[#39D353]", active:true },
  { id:"s6", name:"Rahul Verma",        role:"Wellness Coach",    email:"rahul@swaasthya.com",  phone:"9876540006", specialization:["Mindfulness","CBT","Stress Mgmt"],             accent:"#888888", dot:"bg-[#888]",    active:false },
];

const DAYS  = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const HOURS = ["06:00","07:00","08:00","09:00","10:00","11:00","12:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00"];

const SCHEDULE: { staffId:string; day:string; hour:string; booked:boolean; label?:string }[] = [
  { staffId:"s1", day:"Mon", hour:"09:00", booked:true,  label:"Priya M." },
  { staffId:"s1", day:"Mon", hour:"10:00", booked:true,  label:"Rohan K." },
  { staffId:"s1", day:"Tue", hour:"09:00", booked:true,  label:"Amit V." },
  { staffId:"s1", day:"Thu", hour:"15:00", booked:true,  label:"Deepika R." },
  { staffId:"s2", day:"Mon", hour:"07:00", booked:true,  label:"Karan J." },
  { staffId:"s2", day:"Wed", hour:"18:00", booked:true,  label:"Deepika R." },
  { staffId:"s2", day:"Fri", hour:"08:00", booked:false },
  { staffId:"s3", day:"Mon", hour:"11:00", booked:true,  label:"Ananya S." },
  { staffId:"s3", day:"Tue", hour:"10:00", booked:true,  label:"Sunita P." },
  { staffId:"s4", day:"Tue", hour:"08:00", booked:true,  label:"Rajiv N." },
  { staffId:"s4", day:"Thu", hour:"14:00", booked:true,  label:"Priya M." },
  { staffId:"s5", day:"Mon", hour:"14:00", booked:true,  label:"Karan J." },
  { staffId:"s5", day:"Fri", hour:"16:00", booked:true,  label:"Rohan K." },
];

export default function StaffPage() {
  const [selected, setSelected] = useState<typeof STAFF[0] | null>(null);
  const [weekOffset, setWeekOffset] = useState(0);

  const activeStaff = selected ? [selected] : STAFF.filter((s) => s.active);
  const getSlot = (sid: string, day: string, hour: string) =>
    SCHEDULE.find((s) => s.staffId === sid && s.day === day && s.hour === hour);

  return (
    <div className="space-y-5 max-w-7xl">

      {/* Staff roster */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
        {STAFF.map((s) => {
          const isSel = selected?.id === s.id;
          return (
            <button key={s.id} onClick={() => setSelected(isSel ? null : s)}
              className={cn(
                "premium-card rounded-lg p-3.5 text-center transition-all",
                isSel ? "border-opacity-40" : "",
                !s.active && "opacity-35"
              )}
              style={isSel ? { borderColor: `${s.accent}30`, boxShadow: `0 0 20px ${s.accent}10` } : {}}>
              <div className="relative w-10 h-10 rounded bg-[#141414] border border-[#1A1A1A] flex items-center justify-center text-[0.72rem] font-black text-white/30 mx-auto mb-2">
                {getInitials(s.name)}
                <span className={cn("absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-[#111]", s.active ? s.dot : "bg-[#333]")}
                  style={s.active ? { boxShadow: `0 0 6px ${s.accent}80` } : {}} />
              </div>
              <p className="text-white text-[0.65rem] font-black truncate">{s.name.split(" ")[0]}</p>
              <p className="text-white/20 text-[0.58rem] truncate">{s.role}</p>
            </button>
          );
        })}
      </div>

      {/* Selected staff profile */}
      {selected && (
        <div className="premium-card rounded-lg p-5 flex flex-col sm:flex-row items-start gap-4 animate-fade-in">
          <div className="w-12 h-12 rounded bg-[#141414] border border-[#1A1A1A] flex items-center justify-center text-base font-black text-white/30 shrink-0">
            {getInitials(selected.name)}
          </div>
          <div className="flex-1">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div>
                <h3 className="text-white font-black text-sm">{selected.name}</h3>
                <p className="text-white/30 text-[0.72rem]">{selected.role}</p>
              </div>
              <Badge variant={selected.active ? "green" : "slate"}>
                {selected.active ? "Active" : "On Leave"}
              </Badge>
            </div>
            <div className="flex flex-wrap gap-3 mb-3">
              <span className="flex items-center gap-1 text-[0.68rem] text-white/25"><Mail className="w-2.5 h-2.5" />{selected.email}</span>
              <span className="flex items-center gap-1 text-[0.68rem] text-white/25"><Phone className="w-2.5 h-2.5" />{selected.phone}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {selected.specialization.map((sp) => (
                <span key={sp} className="text-[0.6rem] px-2 py-0.5 rounded border border-[#1A1A1A] text-white/25 font-semibold uppercase tracking-wider">{sp}</span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Schedule grid */}
      <div className="premium-card rounded-lg overflow-hidden">
        <div className="h-px bg-gradient-to-r from-transparent via-[#00D4FF]/15 to-transparent" />
        <div className="flex items-center justify-between px-5 py-3 border-b border-[#0F0F0F]">
          <p className="label-athletic text-white/25 flex items-center gap-2">
            <Calendar className="w-3 h-3 text-[#00D4FF]" />
            {selected ? `${selected.name.split(" ").slice(0,2).join(" ")} · Schedule` : "Team Schedule"}
            {weekOffset === 0 ? " · Current Week" : ` · Week ${weekOffset > 0 ? "+" : ""}${weekOffset}`}
          </p>
          <div className="flex items-center gap-1.5">
            <button onClick={() => setWeekOffset(w => w - 1)} className="p-1.5 rounded hover:bg-[#111] text-white/25 hover:text-white/60 transition-colors">
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button onClick={() => setWeekOffset(0)} className="text-[0.62rem] font-bold uppercase tracking-wider text-[#00D4FF]/60 hover:text-[#00D4FF] px-1.5 transition-colors">Today</button>
            <button onClick={() => setWeekOffset(w => w + 1)} className="p-1.5 rounded hover:bg-[#111] text-white/25 hover:text-white/60 transition-colors">
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#0F0F0F]">
                <th className="label-athletic text-white/15 px-4 py-2.5 text-left w-16">Time</th>
                {DAYS.map((d) => (
                  <th key={d} className="label-athletic text-white/15 px-2 py-2.5 text-center min-w-[90px]">{d}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0A0A0A]">
              {HOURS.map((hour) => (
                <tr key={hour} className="hover:bg-white/1 transition-colors">
                  <td className="px-4 py-1.5 text-[0.62rem] text-white/20 font-mono">{hour}</td>
                  {DAYS.map((day) => {
                    const cells = activeStaff.map((s) => ({ staff: s, slot: getSlot(s.id, day, hour) })).filter(({slot}) => slot);
                    return (
                      <td key={day} className="px-1 py-1">
                        {cells.map(({ staff, slot }) => (
                          <div key={staff.id}
                            className="rounded text-[0.58rem] px-1.5 py-1 mb-0.5 cursor-pointer transition-opacity hover:opacity-80"
                            style={{
                              background: slot!.booked ? `${staff.accent}12` : "transparent",
                              border: `1px solid ${slot!.booked ? staff.accent + "25" : "#141414"}`,
                            }}>
                            <div className="flex items-center gap-1">
                              {slot!.booked
                                ? <CheckCircle2 className="w-2.5 h-2.5 shrink-0" style={{ color: staff.accent }} />
                                : <XCircle className="w-2.5 h-2.5 text-white/10 shrink-0" />
                              }
                              <span style={{ color: slot!.booked ? staff.accent : "rgba(255,255,255,0.15)" }} className="font-bold">
                                {slot!.booked ? slot!.label ?? "Booked" : "Free"}
                              </span>
                            </div>
                          </div>
                        ))}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4 px-5 py-3 border-t border-[#0F0F0F]">
          {activeStaff.map((s) => (
            <div key={s.id} className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full" style={{ background: s.accent, boxShadow: `0 0 6px ${s.accent}70` }} />
              <span className="text-[0.62rem] font-semibold text-white/25">{s.name.split(" ").slice(0,2).join(" ")}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
