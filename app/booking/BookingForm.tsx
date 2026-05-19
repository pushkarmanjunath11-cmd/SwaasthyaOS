"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { CheckCircle2, Loader2, AlertCircle, ArrowRight, User, Mail, Phone, Zap, Users, CalendarDays, Clock, FileText } from "lucide-react";
import type { BookingInsert } from "@/types/database";

const services = ["Physiotherapy", "Personal Training", "Sports Recovery", "Mental Wellness", "Yoga Therapy", "Electrotherapy"];
const staff    = ["Dr. Anika Sharma", "Rahul Verma", "Priya Nair", "Coach Vikram", "Dr. Meera Joshi", "Arjun Patel"];
const timeSlots = ["06:00","07:00","08:00","09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00"];

type State = "idle" | "loading" | "success" | "error";

const emptyForm: BookingInsert = {
  customer_name: "", customer_email: "", customer_phone: "",
  service: "", staff_name: "", booking_date: "", booking_time: "",
  notes: "", status: "pending",
};

export default function BookingForm() {
  const [state, setState] = useState<State>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [form, setForm] = useState<BookingInsert>(emptyForm);

  const set = (key: keyof BookingInsert, val: string) =>
    setForm((f) => ({ ...f, [key]: val }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("loading"); setErrorMsg("");
    const { error } = await supabase.from("bookings").insert([form] as any);
    if (error) { setState("error"); setErrorMsg(error.message); }
    else setState("success");
  };

  if (state === "success") {
    return (
      <div className="premium-card rounded-lg p-10 text-center">
        <div className="relative w-14 h-14 mx-auto mb-5">
          <div className="absolute inset-0 rounded-full bg-[#39D353]/20 blur-md" />
          <div className="relative w-14 h-14 rounded-full bg-[#39D353]/10 border border-[#39D353]/20 flex items-center justify-center">
            <CheckCircle2 className="w-7 h-7 text-[#39D353]" />
          </div>
        </div>
        <p className="label-athletic text-[#39D353]/70 mb-3 tracking-[0.2em]">Booking Confirmed</p>
        <h2 className="text-xl font-black text-white tracking-tight mb-3">You're all set!</h2>
        <p className="text-white/30 text-sm leading-relaxed mb-8 max-w-sm mx-auto">
          <strong className="text-white/60">{form.service}</strong> with <strong className="text-white/60">{form.staff_name}</strong> on{" "}
          <strong className="text-white/60">{form.booking_date}</strong> at{" "}
          <strong className="text-white/60">{form.booking_time}</strong>.<br />
          Confirmation sent to <strong className="text-white/60">{form.customer_email}</strong>.
        </p>
        <button onClick={() => { setState("idle"); setForm(emptyForm); }} className="btn-neon">
          Book Another Session
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="premium-card rounded-lg overflow-hidden">
      {/* Top accent */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#00D4FF]/40 to-transparent" />

      <div className="p-7 space-y-7">
        {/* Section 1 — Contact */}
        <div>
          <div className="flex items-center gap-3 mb-5">
            <span className="w-5 h-5 rounded bg-[#00D4FF]/10 border border-[#00D4FF]/20 flex items-center justify-center text-[0.55rem] font-black text-[#00D4FF]">1</span>
            <p className="label-athletic text-white/40 tracking-[0.15em]">Your Details</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Full Name" icon={User} required>
              <input required value={form.customer_name} onChange={(e) => set("customer_name", e.target.value)}
                placeholder="Priya Mehta" className="gym-input" />
            </Field>
            <Field label="Email" icon={Mail} required>
              <input required type="email" value={form.customer_email} onChange={(e) => set("customer_email", e.target.value)}
                placeholder="priya@example.com" className="gym-input" />
            </Field>
            <Field label="Phone" icon={Phone} required>
              <input required value={form.customer_phone} onChange={(e) => set("customer_phone", e.target.value)}
                placeholder="+91 98765 43210" className="gym-input" />
            </Field>
          </div>
        </div>

        <div className="neon-line opacity-20" />

        {/* Section 2 — Session */}
        <div>
          <div className="flex items-center gap-3 mb-5">
            <span className="w-5 h-5 rounded bg-[#FFB800]/10 border border-[#FFB800]/20 flex items-center justify-center text-[0.55rem] font-black text-[#FFB800]">2</span>
            <p className="label-athletic text-white/40 tracking-[0.15em]">Session Details</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Service" icon={Zap} required>
              <select required value={form.service} onChange={(e) => set("service", e.target.value)} className="gym-input">
                <option value="">Select service…</option>
                {services.map((s) => <option key={s}>{s}</option>)}
              </select>
            </Field>
            <Field label="Specialist" icon={Users} required>
              <select required value={form.staff_name} onChange={(e) => set("staff_name", e.target.value)} className="gym-input">
                <option value="">Select specialist…</option>
                {staff.map((s) => <option key={s}>{s}</option>)}
              </select>
            </Field>
            <Field label="Date" icon={CalendarDays} required>
              <input required type="date" value={form.booking_date}
                onChange={(e) => set("booking_date", e.target.value)}
                min={new Date().toISOString().split("T")[0]} className="gym-input" />
            </Field>
            <Field label="Time Slot" icon={Clock} required>
              <select required value={form.booking_time} onChange={(e) => set("booking_time", e.target.value)} className="gym-input">
                <option value="">Select time…</option>
                {timeSlots.map((t) => {
                  const [h] = t.split(":"); const hr = parseInt(h);
                  return <option key={t} value={t}>{`${hr % 12 || 12}:00 ${hr >= 12 ? "PM" : "AM"}`}</option>;
                })}
              </select>
            </Field>
          </div>
        </div>

        <div className="neon-line opacity-20" />

        {/* Notes */}
        <Field label="Notes (optional)" icon={FileText}>
          <textarea value={form.notes ?? ""} onChange={(e) => set("notes", e.target.value)}
            placeholder="Any injuries, conditions, or special requests…"
            rows={3} className="gym-input resize-none" />
        </Field>

        {state === "error" && (
          <div className="flex items-start gap-3 p-3.5 rounded border border-[#FF3B3B]/20 bg-[#FF3B3B]/6 text-[#FF3B3B] text-xs">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg || "Something went wrong. Please try again."}</span>
          </div>
        )}

        <button type="submit" disabled={state === "loading"} className="btn-primary w-full justify-center py-3.5 text-[0.8rem]">
          {state === "loading"
            ? <><Loader2 className="w-4 h-4 animate-spin" /> Confirming…</>
            : <>Confirm Appointment <ArrowRight className="w-4 h-4" /></>
          }
        </button>
      </div>
    </form>
  );
}

function Field({ label, icon: Icon, children, required }: { label: string; icon?: any; children: React.ReactNode; required?: boolean }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="flex items-center gap-1.5 text-[0.68rem] font-bold uppercase tracking-[0.1em] text-white/30">
        {Icon && <Icon className="w-3 h-3" />}
        {label}{required && <span className="text-[#00D4FF]">*</span>}
      </label>
      {children}
    </div>
  );
}
