"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import type { BookingInsert } from "@/types/database";

const services = ["Physiotherapy", "Personal Training", "Sports Recovery", "Mental Wellness", "Yoga Therapy", "Electrotherapy"];
const staff = ["Dr. Anika Sharma", "Rahul Verma", "Priya Nair", "Coach Vikram", "Dr. Meera Joshi", "Arjun Patel"];
const timeSlots = ["06:00","07:00","08:00","09:00","10:00","11:00","12:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00"];

type State = "idle" | "loading" | "success" | "error";

export default function BookingForm() {
  const [state, setState] = useState<State>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [form, setForm] = useState<BookingInsert>({
    customer_name: "",
    customer_email: "",
    customer_phone: "",
    service: "",
    staff_name: "",
    booking_date: "",
    booking_time: "",
    notes: "",
    status: "pending",
  });

  const set = (key: keyof BookingInsert, val: string) =>
    setForm((f) => ({ ...f, [key]: val }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("loading");
    setErrorMsg("");

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error } = await supabase.from("bookings").insert([form] as any);

    if (error) {
      setState("error");
      setErrorMsg(error.message);
    } else {
      setState("success");
    }
  };

  if (state === "success") {
    return (
      <div className="rounded-2xl border border-emerald-500/20 bg-[#16161E] p-10 text-center">
        <div className="w-14 h-14 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-7 h-7 text-emerald-400" />
        </div>
        <h2 className="text-xl font-bold text-white mb-2">Booking Confirmed!</h2>
        <p className="text-slate-400 text-sm mb-6">
          Your appointment for <strong className="text-white">{form.service}</strong> on{" "}
          <strong className="text-white">{form.booking_date}</strong> at{" "}
          <strong className="text-white">{form.booking_time}</strong> has been received.
          We'll send a confirmation to <strong className="text-white">{form.customer_email}</strong>.
        </p>
        <button
          onClick={() => { setState("idle"); setForm({ customer_name:"",customer_email:"",customer_phone:"",service:"",staff_name:"",booking_date:"",booking_time:"",notes:"",status:"pending" }); }}
          className="btn-primary text-sm"
        >
          Book Another Session
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-[#1E1E2A] bg-[#16161E] p-6 space-y-6">
      <div>
        <h2 className="text-lg font-bold text-white mb-1">Your Details</h2>
        <p className="text-slate-500 text-xs">Fill in your contact information</p>
      </div>

      {/* Personal info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Full Name" required>
          <input required value={form.customer_name} onChange={(e) => set("customer_name", e.target.value)}
            placeholder="Priya Mehta" className="form-input" />
        </Field>
        <Field label="Email Address" required>
          <input required type="email" value={form.customer_email} onChange={(e) => set("customer_email", e.target.value)}
            placeholder="priya@example.com" className="form-input" />
        </Field>
        <Field label="Phone Number" required>
          <input required value={form.customer_phone} onChange={(e) => set("customer_phone", e.target.value)}
            placeholder="+91 98765 43210" className="form-input" />
        </Field>
      </div>

      <hr className="border-[#1E1E2A]" />

      <div>
        <h3 className="text-sm font-semibold text-white mb-1">Session Details</h3>
        <p className="text-slate-500 text-xs">Select your preferred service and therapist</p>
      </div>

      {/* Service & staff */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Service" required>
          <select required value={form.service} onChange={(e) => set("service", e.target.value)} className="form-input">
            <option value="">Select service…</option>
            {services.map((s) => <option key={s}>{s}</option>)}
          </select>
        </Field>
        <Field label="Preferred Specialist" required>
          <select required value={form.staff_name} onChange={(e) => set("staff_name", e.target.value)} className="form-input">
            <option value="">Select specialist…</option>
            {staff.map((s) => <option key={s}>{s}</option>)}
          </select>
        </Field>
        <Field label="Date" required>
          <input required type="date" value={form.booking_date} onChange={(e) => set("booking_date", e.target.value)}
            min={new Date().toISOString().split("T")[0]} className="form-input" />
        </Field>
        <Field label="Time Slot" required>
          <select required value={form.booking_time} onChange={(e) => set("booking_time", e.target.value)} className="form-input">
            <option value="">Select time…</option>
            {timeSlots.map((t) => {
              const [h, m] = t.split(":");
              const hr = parseInt(h);
              const label = `${hr % 12 || 12}:${m} ${hr >= 12 ? "PM" : "AM"}`;
              return <option key={t} value={t}>{label}</option>;
            })}
          </select>
        </Field>
      </div>

      <Field label="Additional Notes (optional)">
        <textarea value={form.notes ?? ""} onChange={(e) => set("notes", e.target.value)}
          placeholder="Any injuries, medical history, or special requests…"
          rows={3} className="form-input resize-none" />
      </Field>

      {state === "error" && (
        <div className="flex items-start gap-2.5 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg || "Something went wrong. Please try again."}</span>
        </div>
      )}

      <button type="submit" disabled={state === "loading"} className="btn-primary w-full justify-center py-3">
        {state === "loading" ? (
          <><Loader2 className="w-4 h-4 animate-spin" /> Booking…</>
        ) : (
          "Confirm Appointment"
        )}
      </button>

      <style jsx>{`
        .form-input {
          width: 100%;
          background: #0F0F14;
          border: 1px solid #1E1E2A;
          border-radius: 0.5rem;
          padding: 0.625rem 0.875rem;
          font-size: 0.875rem;
          color: #F8FAFC;
          transition: border-color 0.15s;
          outline: none;
        }
        .form-input::placeholder { color: #475569; }
        .form-input:focus { border-color: rgba(14, 165, 233, 0.5); }
        .form-input option { background: #16161E; }
      `}</style>
    </form>
  );
}

function Field({ label, children, required }: { label: string; children: React.ReactNode; required?: boolean }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-slate-400">
        {label}{required && <span className="text-sky-400 ml-0.5">*</span>}
      </label>
      {children}
    </div>
  );
}
