import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  Activity, ArrowRight, Star, Users, Calendar, TrendingUp,
  Zap, Shield, Clock, ChevronRight, Dumbbell, Brain, Heart,
  Sparkles, CheckCircle2,
} from "lucide-react";

const stats = [
  { value: "2,400+", label: "Active Members" },
  { value: "98%", label: "Satisfaction Rate" },
  { value: "45+", label: "Expert Staff" },
  { value: "12k+", label: "Sessions/Month" },
];

const services = [
  {
    icon: Heart,
    title: "Physiotherapy",
    desc: "Advanced rehabilitation and pain management with certified physiotherapists.",
    color: "from-rose-500/20 to-pink-600/20 border-rose-500/20",
    iconColor: "text-rose-400",
  },
  {
    icon: Dumbbell,
    title: "Personal Training",
    desc: "One-on-one sessions tailored to your fitness goals and body type.",
    color: "from-amber-500/20 to-orange-600/20 border-amber-500/20",
    iconColor: "text-amber-400",
  },
  {
    icon: Brain,
    title: "Mental Wellness",
    desc: "Mindfulness, meditation, and stress recovery programs for holistic health.",
    color: "from-violet-500/20 to-purple-600/20 border-violet-500/20",
    iconColor: "text-violet-400",
  },
  {
    icon: Activity,
    title: "Sports Recovery",
    desc: "Cutting-edge sports massage and recovery protocols for athletes.",
    color: "from-sky-500/20 to-blue-600/20 border-sky-500/20",
    iconColor: "text-sky-400",
  },
];

const features = [
  { icon: Zap, title: "AI-Powered Scheduling", desc: "Smart booking that learns your preferences and optimizes your schedule." },
  { icon: Shield, title: "Progress Tracking", desc: "Comprehensive dashboards tracking every metric of your health journey." },
  { icon: Clock, title: "24/7 Support", desc: "Round-the-clock assistance via our AI assistant and dedicated staff." },
  { icon: Sparkles, title: "Personalized Plans", desc: "Adaptive programs that evolve as you improve and reach new milestones." },
];

const testimonials = [
  { name: "Priya Mehta", role: "Marathon Runner", rating: 5, text: "The physiotherapy team helped me recover from my knee injury in record time. Back to running marathons!" },
  { name: "Rohan Sharma", role: "Software Engineer", rating: 5, text: "The online booking is seamless. I book my sessions during lunch and the AI reminders keep me accountable." },
  { name: "Dr. Ananya Singh", role: "Medical Professional", rating: 5, text: "As a doctor myself, I'm impressed by the clinical standards and personalized care approach here." },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0F0F14]">
      <Navbar />

      {/* Hero */}
      <section className="hero-bg pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-sky-500/5 blur-3xl" />
          <div className="absolute top-1/2 -left-40 w-96 h-96 rounded-full bg-blue-600/5 blur-3xl" />
        </div>

        <div className="max-w-5xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-medium mb-8">
            <Sparkles className="w-3.5 h-3.5" />
            AI-Powered Fitness & Physiotherapy Platform
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight mb-6">
            Your Health Journey,{" "}
            <span className="gradient-text">Intelligently</span>{" "}
            Managed
          </h1>

          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed mb-10">
            Swaasthya OS combines cutting-edge AI with world-class fitness and physiotherapy care — seamless booking, personalised plans, real-time progress tracking.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/booking" className="btn-primary text-sm px-6 py-3">
              Book Your First Session
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/services" className="btn-ghost text-sm px-6 py-3">
              Explore Services
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-16 pt-10 border-t border-[#1E1E2A]">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-2xl sm:text-3xl font-black gradient-text">{s.value}</p>
                <p className="text-slate-500 text-sm mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-sky-400 text-sm font-semibold uppercase tracking-widest mb-3">What We Offer</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">World-Class Services</h2>
            <p className="text-slate-500 mt-3 max-w-xl mx-auto">From clinical physiotherapy to elite personal training — expert care under one roof.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((svc) => {
              const Icon = svc.icon;
              return (
                <Link
                  key={svc.title}
                  href="/services"
                  className={`group rounded-2xl p-6 bg-gradient-to-br border card-hover transition-all ${svc.color}`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 bg-white/5`}>
                    <Icon className={`w-5 h-5 ${svc.iconColor}`} />
                  </div>
                  <h3 className="text-white font-semibold mb-2">{svc.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{svc.desc}</p>
                  <div className={`mt-4 flex items-center gap-1 text-xs font-medium ${svc.iconColor}`}>
                    Learn more <ChevronRight className="w-3 h-3" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#16161E]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <p className="text-sky-400 text-sm font-semibold uppercase tracking-widest mb-3">Why Swaasthya OS</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-5">Built for Modern Wellness</h2>
              <p className="text-slate-400 leading-relaxed mb-8">
                We've reimagined the entire wellness experience — from the moment you book to your last recovery session. Every touchpoint is designed around you.
              </p>
              <ul className="space-y-3 mb-8">
                {["Smart AI scheduling", "Real-time progress dashboards", "Certified expert staff", "Personalised recovery plans"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-slate-300 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/membership" className="btn-primary text-sm">
                See Membership Plans <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((f) => {
                const Icon = f.icon;
                return (
                  <div key={f.title} className="p-5 rounded-xl border border-[#1E1E2A] bg-[#0F0F14] card-hover">
                    <div className="w-9 h-9 rounded-lg bg-sky-500/10 flex items-center justify-center mb-3">
                      <Icon className="w-4 h-4 text-sky-400" />
                    </div>
                    <h4 className="text-white text-sm font-semibold mb-1.5">{f.title}</h4>
                    <p className="text-slate-500 text-xs leading-relaxed">{f.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-sky-400 text-sm font-semibold uppercase tracking-widest mb-3">Testimonials</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Loved by Members</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="rounded-2xl border border-[#1E1E2A] bg-[#16161E] p-6 card-hover">
                <div className="flex items-center gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-5">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-sky-500/30 to-blue-600/30 flex items-center justify-center text-xs font-bold text-sky-400">
                    {t.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">{t.name}</p>
                    <p className="text-slate-500 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <div className="rounded-3xl border border-sky-500/20 bg-gradient-to-br from-sky-500/10 to-blue-600/10 p-12">
            <Sparkles className="w-8 h-8 text-sky-400 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-white mb-4">Start Your Wellness Journey Today</h2>
            <p className="text-slate-400 mb-8">Book your first session in under 2 minutes. No commitment required.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/booking" className="btn-primary text-sm px-8 py-3">
                Book a Session <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/membership" className="btn-ghost text-sm px-8 py-3">
                View Memberships
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
