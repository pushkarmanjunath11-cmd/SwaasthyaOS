import BookingForm from "./BookingForm";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { CalendarDays, Clock, Shield, CheckCircle2 } from "lucide-react";

export default function BookingPage() {
  return (
    <div className="min-h-screen bg-[#0F0F14]">
      <Navbar />

      <section className="pt-28 pb-8 px-4 sm:px-6 lg:px-8 hero-bg">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sky-400 text-sm font-semibold uppercase tracking-widest mb-3">Appointment Booking</p>
          <h1 className="text-3xl sm:text-4xl font-black text-white mb-3">
            Book Your <span className="gradient-text">Session</span>
          </h1>
          <p className="text-slate-400">Choose your service, specialist, and preferred time slot. Instant confirmation.</p>
        </div>
      </section>

      <section className="py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <BookingForm />
          </div>

          {/* Sidebar info */}
          <div className="space-y-5">
            <div className="rounded-xl border border-[#1E1E2A] bg-[#16161E] p-5">
              <h3 className="text-white font-semibold text-sm mb-4">Booking Information</h3>
              <ul className="space-y-3">
                {[
                  { icon: CalendarDays, text: "Appointments confirmed within minutes" },
                  { icon: Clock, text: "Sessions from 6 AM to 9 PM, 7 days a week" },
                  { icon: Shield, text: "Free cancellation up to 24 hours prior" },
                  { icon: CheckCircle2, text: "SMS & email reminders sent automatically" },
                ].map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-start gap-3 text-slate-400 text-xs">
                    <Icon className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                    {text}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#1E1E2A] bg-[#16161E] p-5">
              <h3 className="text-white font-semibold text-sm mb-3">Available Time Slots</h3>
              <div className="grid grid-cols-3 gap-2">
                {["6:00 AM","7:00 AM","8:00 AM","9:00 AM","10:00 AM","11:00 AM","12:00 PM","2:00 PM","3:00 PM","4:00 PM","5:00 PM","6:00 PM"].map((t) => (
                  <span key={t} className="text-[10px] text-center text-slate-500 bg-[#1E1E2A] rounded-lg py-1.5 px-1">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-sky-500/20 bg-sky-500/5 p-5">
              <p className="text-sky-400 text-xs font-semibold mb-1">First Visit?</p>
              <p className="text-slate-400 text-xs leading-relaxed">
                Your first physiotherapy session includes a complimentary 15-min assessment with no extra charge.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
