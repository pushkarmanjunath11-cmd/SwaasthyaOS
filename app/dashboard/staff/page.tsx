"use client";

import { useState } from "react";
import { Clock, User, CheckCircle2, XCircle, Calendar, ChevronLeft, ChevronRight, Phone, Mail } from "lucide-react";
import { cn, getInitials } from "@/lib/utils";
import Badge from "@/components/ui/Badge";

const STAFF = [
  { id:"s1", name:"Dr. Anika Sharma", role:"Physiotherapist", email:"anika@swaasthya.com", phone:"9876540001", specialization:["Ortho Physio","Sports Rehab","Manual Therapy"], color:"sky", active:true },
  { id:"s2", name:"Coach Vikram Singh", role:"Personal Trainer", email:"vikram@swaasthya.com", phone:"9876540002", specialization:["Strength","Conditioning","HIIT"], color:"amber", active:true },
  { id:"s3", name:"Priya Nair", role:"Yoga Therapist", email:"priya@swaasthya.com", phone:"9876540003", specialization:["Hatha Yoga","Therapeutic Yoga","Pranayama"], color:"violet", active:true },
  { id:"s4", name:"Dr. Meera Joshi", role:"Physiotherapist", email:"meera@swaasthya.com", phone:"9876540004", specialization:["Neuro Physio","Pelvic Floor","Electrotherapy"], color:"rose", active:true },
  { id:"s5", name:"Arjun Patel", role:"Sports Therapist", email:"arjun@swaasthya.com", phone:"9876540005", specialization:["Sports Massage","Cupping","Recovery"], color:"emerald", active:true },
  { id:"s6", name:"Rahul Verma", role:"Wellness Coach", email:"rahul@swaasthya.com", phone:"9876540006", specialization:["Mindfulness","CBT Coaching","Stress Mgmt"], color:"blue", active:false },
];

const DAYS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const HOURS = ["06:00","07:00","08:00","09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00"];

type Slot = { staffId: string; hour: string; day: string; booked: boolean; label?: string };

const SCHEDULE: Slot[] = [
  { staffId:"s1", day:"Mon", hour:"09:00", booked:true, label:"Priya M." },
  { staffId:"s1", day:"Mon", hour:"10:00", booked:true, label:"Rohan K." },
  { staffId:"s1", day:"Mon", hour:"11:00", booked:false },
  { staffId:"s1", day:"Tue", hour:"09:00", booked:true, label:"Amit V." },
  { staffId:"s2", day:"Mon", hour:"07:00", booked:true, label:"Karan J." },
  { staffId:"s2", day:"Mon", hour:"08:00", booked:false },
  { staffId:"s2", day:"Wed", hour:"18:00", booked:true, label:"Deepika R." },
  { staffId:"s3", day:"Mon", hour:"11:00", booked:true, label:"Ananya S." },
  { staffId:"s3", day:"Tue", hour:"10:00", booked:true, label:"Sunita P." },
  { staffId:"s4", day:"Tue", hour:"08:00", booked:true, label:"Rajiv N." },
  { staffId:"s4", day:"Thu", hour:"15:00", booked:true, label:"Priya M." },
  { staffId:"s5", day:"Mon", hour:"14:00", booked:true, label:"Karan J." },
  { staffId:"s5", day:"Fri", hour:"16:00", booked:true, label:"Rohan K." },
];

const colorClass: Record<string, { badge: string; bg: string; dot: string }> = {
  sky:     { badge: "blue",   bg: "bg-sky-500/20 border-sky-500/30",     dot: "bg-sky-400" },
  amber:   { badge: "amber",  bg: "bg-amber-500/20 border-amber-500/30", dot: "bg-amber-400" },
  violet:  { badge: "purple", bg: "bg-violet-500/20 border-violet-500/30", dot: "bg-violet-400" },
  rose:    { badge: "red",    bg: "bg-rose-500/20 border-rose-500/30",   dot: "bg-rose-400" },
  emerald: { badge: "green",  bg: "bg-emerald-500/20 border-emerald-500/30", dot: "bg-emerald-400" },
  blue:    { badge: "blue",   bg: "bg-blue-500/20 border-blue-500/30",   dot: "bg-blue-400" },
};

export default function StaffPage() {
  const [selectedStaff, setSelectedStaff] = useState<typeof STAFF[0] | null>(null);
  const [weekOffset, setWeekOffset] = useState(0);

  const activeStaff = selectedStaff ? [selectedStaff] : STAFF.filter((s) => s.active);

  const getSlot = (staffId: string, day: string, hour: string) =>
    SCHEDULE.find((s) => s.staffId === staffId && s.day === day && s.hour === hour);

  return (
    <div className="space-y-5 max-w-7xl">
      {/* Staff cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {STAFF.map((s) => {
          const c = colorClass[s.color];
          const isSelected = selectedStaff?.id === s.id;
          return (
            <button
              key={s.id}
              onClick={() => setSelectedStaff(isSelected ? null : s)}
              className={cn(
                "rounded-xl border p-3 text-center card-hover transition-all",
                isSelected ? `${c.bg} border-current` : "bg-[#16161E] border-[#1E1E2A] hover:border-[#2A2A38]",
                !s.active && "opacity-50"
              )}
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-700 to-slate-600 flex items-center justify-center text-sm font-bold text-white mx-auto mb-2 relative">
                {getInitials(s.name)}
                <span className={cn("absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-[#16161E]", s.active ? "bg-emerald-400" : "bg-slate-600")} />
              </div>
              <p className="text-white text-[11px] font-semibold leading-tight truncate">{s.name.split(" ")[0]}</p>
              <p className="text-slate-500 text-[9px] truncate">{s.role}</p>
            </button>
          );
        })}
      </div>

      {/* Selected staff profile */}
      {selectedStaff && (
        <div className="rounded-xl border border-[#1E1E2A] bg-[#16161E] p-5 flex flex-col sm:flex-row items-start gap-4 animate-fade-in">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-sky-500/20 to-blue-600/20 flex items-center justify-center text-lg font-bold text-sky-400 shrink-0">
            {getInitials(selectedStaff.name)}
          </div>
          <div className="flex-1">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-white font-bold">{selectedStaff.name}</h3>
                <p className="text-slate-400 text-xs">{selectedStaff.role}</p>
              </div>
              <Badge variant={selectedStaff.active ? "green" : "slate"}>
                {selectedStaff.active ? "Active" : "On Leave"}
              </Badge>
            </div>
            <div className="flex flex-wrap gap-3 mt-2 text-xs text-slate-500">
              <span className="flex items-center gap-1"><Mail className="w-3 h-3" />{selectedStaff.email}</span>
              <span className="flex items-center gap-1"><Phone className="w-3 h-3" />{selectedStaff.phone}</span>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {selectedStaff.specialization.map((sp) => (
                <span key={sp} className="text-[10px] px-2 py-0.5 rounded-full bg-[#1E1E2A] text-slate-400 border border-[#2A2A38]">{sp}</span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Schedule grid */}
      <div className="rounded-xl border border-[#1E1E2A] bg-[#16161E] overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3 border-b border-[#1E1E2A]">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Calendar className="w-4 h-4 text-sky-400" />
            {selectedStaff ? `${selectedStaff.name.split(" ")[0]}'s Schedule` : "Team Schedule"} — Week {weekOffset === 0 ? "(Current)" : `${weekOffset > 0 ? "+" : ""}${weekOffset}`}
          </h3>
          <div className="flex items-center gap-2">
            <button onClick={() => setWeekOffset((w) => w - 1)} className="p-1.5 rounded-lg hover:bg-[#1E1E2A] text-slate-400 hover:text-white transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button onClick={() => setWeekOffset(0)} className="text-[10px] text-sky-400 hover:text-sky-300 px-2">Today</button>
            <button onClick={() => setWeekOffset((w) => w + 1)} className="p-1.5 rounded-lg hover:bg-[#1E1E2A] text-slate-400 hover:text-white transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#1E1E2A]">
                <th className="text-left text-[10px] font-semibold text-slate-600 uppercase tracking-wider px-4 py-3 w-20">Time</th>
                {DAYS.map((d) => (
                  <th key={d} className="text-center text-[10px] font-semibold text-slate-500 uppercase tracking-wider px-2 py-3 min-w-[100px]">{d}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E1E2A]/50">
              {HOURS.map((hour) => (
                <tr key={hour} className="hover:bg-white/1 transition-colors">
                  <td className="px-4 py-1.5 text-[10px] text-slate-600 font-medium">{hour}</td>
                  {DAYS.map((day) => {
                    const cells = activeStaff
                      .map((s) => ({ staff: s, slot: getSlot(s.id, day, hour) }))
                      .filter(({ slot }) => slot);

                    return (
                      <td key={day} className="px-1 py-1.5">
                        {cells.map(({ staff, slot }) => {
                          const c = colorClass[staff.color];
                          return (
                            <div key={staff.id} className={cn("rounded text-[9px] px-1.5 py-1 border mb-0.5 cursor-pointer hover:opacity-90", c.bg)}>
                              <div className="flex items-center gap-1">
                                {slot!.booked ? (
                                  <CheckCircle2 className="w-2.5 h-2.5 text-current shrink-0" />
                                ) : (
                                  <XCircle className="w-2.5 h-2.5 text-slate-600 shrink-0" />
                                )}
                                <span className={slot!.booked ? "text-current font-medium" : "text-slate-600"}>
                                  {slot!.booked ? slot!.label ?? "Booked" : "Free"}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4 px-5 py-3 border-t border-[#1E1E2A]">
          {activeStaff.map((s) => {
            const c = colorClass[s.color];
            return (
              <div key={s.id} className="flex items-center gap-1.5 text-[10px] text-slate-500">
                <span className={cn("w-2 h-2 rounded-full", c.dot)} />
                {s.name.split(" ").slice(0,2).join(" ")}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
