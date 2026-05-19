import BookingForm from "./BookingForm";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { CalendarDays, Clock, Shield, CheckCircle2, Zap } from "lucide-react";

const timeSlotGroups = [
  { label: "Morning", slots: ["6:00 AM","7:00 AM","8:00 AM","9:00 AM","10:00 AM","11:00 AM"] },
  { label: "Afternoon", slots: ["12:00 PM","1:00 PM","2:00 PM","3:00 PM"] },
  { label: "Evening", slots: ["4:00 PM","5:00 PM","6:00 PM","7:00 PM","8:00 PM","9:00 PM"] },
];

export default function BookingPage() {
  return (
    <div className="min-h-screen bg-[#080808]">
      <Navbar />

      {/* Header */}
      <section className="relative pt-32 pb-10 px-5 sm:px-8 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#00D4FF]/4 blur-[100px] rounded-full pointer-events-none" />
        <div className="relative max-w-3xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="turf-bar" />
            <p className="label-athletic text-white/30">Appointment Booking</p>
            <div className="turf-bar" />
          </div>
          <h1 className="text-[clamp(2rem,6vw,4rem)] font-black text-white tracking-tighter leading-[0.9] mb-4">
            BOOK YOUR<br /><span className="gradient-text">SESSION</span>
          </h1>
          <p className="text-white/30 max-w-md mx-auto">Choose your service, specialist, and time. Instant confirmation via SMS.</p>
        </div>
      </section>

      {/* Main */}
      <section className="pb-20 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Form */}
          <div className="lg:col-span-2">
            <BookingForm />
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Info */}
            <div className="premium-card rounded-lg p-5">
              <p className="label-athletic text-white/30 mb-4">Booking Info</p>
              <ul className="space-y-3.5">
                {[
                  { icon: CalendarDays, text: "Instant confirmation via SMS & email" },
                  { icon: Clock,        text: "Sessions from 6 AM to 9 PM, 7 days" },
                  { icon: Shield,       text: "Free cancellation up to 24 hrs prior" },
                  { icon: CheckCircle2, text: "Auto reminders 1 day and 1 hour before" },
                  { icon: Zap,          text: "AI-matched specialist recommendation" },
                ].map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-start gap-3 text-white/30 text-[0.75rem]">
                    <Icon className="w-3.5 h-3.5 text-[#00D4FF] shrink-0 mt-0.5" />
                    {text}
                  </li>
                ))}
              </ul>
            </div>

            {/* Time slots */}
            <div className="premium-card rounded-lg p-5">
              <p className="label-athletic text-white/30 mb-4">Available Slots</p>
              {timeSlotGroups.map((g) => (
                <div key={g.label} className="mb-4">
                  <p className="text-[0.6rem] font-bold uppercase tracking-wider text-white/20 mb-2">{g.label}</p>
                  <div className="grid grid-cols-3 gap-1.5">
                    {g.slots.map((t) => (
                      <span key={t} className="text-[0.6rem] text-center text-white/20 bg-[#111] border border-[#141414] rounded py-1.5 px-1">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* First visit callout */}
            <div className="rounded-lg border border-[#39D353]/15 bg-[#39D353]/4 p-5">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#39D353] shadow-[0_0_6px_rgba(57,211,83,0.8)]" />
                <p className="text-[0.68rem] font-black uppercase tracking-[0.12em] text-[#39D353]">First Visit Offer</p>
              </div>
              <p className="text-white/30 text-[0.72rem] leading-relaxed">
                Complimentary 15-min assessment included with your first physiotherapy session.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
