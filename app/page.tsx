import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  ArrowRight, Heart, Dumbbell, Brain, Activity,
  Zap, Shield, Users, TrendingUp, ChevronRight,
  CheckCircle2, Clock, Star,
} from "lucide-react";

const stats = [
  { value: "2,400+", label: "Elite Members" },
  { value: "98%",    label: "Recovery Rate" },
  { value: "45+",    label: "Specialists" },
  { value: "12K",    label: "Sessions / Month" },
];

const disciplines = [
  {
    icon: Heart,
    tag:  "Physiotherapy",
    title: "Clinical Recovery",
    desc:  "Evidence-based rehabilitation from India's top physiotherapists — ACL recovery, sports injuries, chronic pain.",
    accent: "#FF3B3B",
    bar: "bg-[#FF3B3B]",
  },
  {
    icon: Dumbbell,
    tag:  "Performance",
    title: "Strength & Conditioning",
    desc:  "Elite 1-on-1 programming from certified coaches — strength, power, body composition.",
    accent: "#FFB800",
    bar: "bg-[#FFB800]",
  },
  {
    icon: Activity,
    tag:  "Recovery",
    title: "Sports Recovery Lab",
    desc:  "Cupping, TENS, sports massage, and advanced modalities to keep athletes competing at peak.",
    accent: "#00D4FF",
    bar: "bg-[#00D4FF]",
  },
  {
    icon: Brain,
    tag:  "Wellness",
    title: "Mind & Body Balance",
    desc:  "Guided mindfulness, breathwork, and stress-management coaching for whole-body wellness.",
    accent: "#A78BFA",
    bar: "bg-[#A78BFA]",
  },
];

const features = [
  { icon: Zap,       title: "AI Scheduling",      desc: "Intelligent booking that learns your patterns and maximises specialist availability." },
  { icon: Shield,    title: "Progress Analytics",  desc: "Real-time dashboards tracking every metric of your recovery and performance journey." },
  { icon: Clock,     title: "6 AM – 10 PM",        desc: "Extended hours across all 7 days with dedicated evening and early-morning slots." },
  { icon: TrendingUp, title: "Adaptive Programs",  desc: "Programs that evolve weekly based on your biometrics and progress data." },
];

const testimonials = [
  { name: "Priya Mehta",     role: "Marathon Runner",        rating: 5, text: "Recovered from ACL surgery in record time. Back to racing marathons within 6 months — the physio team here is extraordinary." },
  { name: "Rohan Kapoor",    role: "Software Engineer",      rating: 5, text: "Booked my first session in 2 minutes from my phone. The AI reminders and progress dashboard keep me accountable every week." },
  { name: "Dr. Ananya Singh", role: "Medical Professional",  rating: 5, text: "As a doctor, I'm genuinely impressed by the clinical rigor and personalised approach. This is how wellness should work." },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#080808]">
      <Navbar />

      {/* ── HERO ──────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
        {/* Atmospheric background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[#080808]" />
          {/* Turf-inspired floor gradient at bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-[#39D353]/4 to-transparent" />
          {/* Neon blue spotlight */}
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[400px] rounded-full bg-[#00D4FF]/5 blur-[120px]" />
          {/* Gold spotlight */}
          <div className="absolute top-1/3 right-1/4 w-[400px] h-[300px] rounded-full bg-[#FFB800]/4 blur-[100px]" />
          {/* Grid overlay */}
          <div className="absolute inset-0 opacity-[0.025]" style={{
            backgroundImage: "linear-gradient(rgba(0,212,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.5) 1px, transparent 1px)",
            backgroundSize: "80px 80px"
          }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-32 pb-20">
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-8">
            <div className="turf-bar" />
            <p className="label-athletic text-[#39D353]/70 tracking-[0.25em]">
              India's Premier Fitness OS — Est. 2024
            </p>
          </div>

          {/* Headline */}
          <h1 className="font-black leading-[0.9] tracking-tighter text-white mb-6" style={{ fontSize: "clamp(3rem, 9vw, 7rem)" }}>
            TRAIN.<br />
            <span className="gradient-text">RECOVER.</span><br />
            PERFORM.
          </h1>

          <p className="text-white/35 text-lg max-w-lg leading-relaxed mb-10">
            The AI-powered operating system for elite fitness centers and physiotherapy clinics. From first rep to full recovery.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link href="/booking" className="btn-primary px-7 py-3.5 text-[0.78rem]">
              Book a Session <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/services" className="btn-neon px-7 py-3.5 text-[0.78rem]">
              Explore Services
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-0 mt-20 border border-[#141414] rounded-lg overflow-hidden">
            {stats.map((s, i) => (
              <div key={s.label} className={`py-6 px-5 text-center ${i !== stats.length - 1 ? "border-r border-[#141414]" : ""} bg-[#0D0D0D]`}>
                <p className="text-[1.8rem] font-black text-white tracking-tighter leading-none mb-1.5">{s.value}</p>
                <p className="label-athletic text-white/25">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
          <div className="w-px h-12 bg-gradient-to-b from-[#00D4FF] to-transparent" />
          <span className="label-athletic text-white/40">Scroll</span>
        </div>
      </section>

      {/* ── DISCIPLINES ──────────────────────────────────── */}
      <section className="py-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-14 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="turf-bar" />
                <p className="label-athletic text-white/30">What We Offer</p>
              </div>
              <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-black text-white tracking-tighter">
                Four Disciplines.<br />One Operating System.
              </h2>
            </div>
            <Link href="/services" className="hidden sm:flex items-center gap-2 text-[0.72rem] font-bold uppercase tracking-wider text-white/30 hover:text-[#00D4FF] transition-colors whitespace-nowrap">
              All Services <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {disciplines.map((d) => {
              const Icon = d.icon;
              return (
                <Link key={d.title} href="/services" className="group premium-card rounded-lg p-6 block">
                  <div className="flex items-start justify-between mb-8">
                    <div className="w-10 h-10 rounded" style={{ background: `${d.accent}12`, border: `1px solid ${d.accent}20` }}>
                      <div className="w-full h-full flex items-center justify-center">
                        <Icon className="w-5 h-5" style={{ color: d.accent }} />
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-white/15 group-hover:text-white/40 group-hover:translate-x-0.5 transition-all" />
                  </div>

                  <div className={`h-0.5 w-8 rounded-full mb-4 ${d.bar}`} />
                  <p className="label-athletic mb-1" style={{ color: d.accent }}>{d.tag}</p>
                  <h3 className="text-white font-black text-[0.95rem] mb-3 leading-tight">{d.title}</h3>
                  <p className="text-white/30 text-[0.78rem] leading-relaxed">{d.desc}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CINEMATIC DIVIDER ───────────────────────────── */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[#0A0A0A]" />
        <div className="absolute inset-0" style={{
          backgroundImage: "repeating-linear-gradient(90deg, #39D353 0px, #39D353 2px, transparent 2px, transparent 80px)",
          opacity: 0.06,
        }} />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-transparent to-[#080808]" />
        <div className="relative max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <p className="text-[clamp(1.5rem,4vw,2.5rem)] font-black text-white/10 uppercase tracking-[0.2em]">
            STRENGTH · RECOVERY · PERFORMANCE · WELLNESS
          </p>
        </div>
      </section>

      {/* ── WHY SWAASTHYA ────────────────────────────────── */}
      <section className="py-24 px-5 sm:px-8 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="turf-bar" />
                <p className="label-athletic text-white/30">The OS Advantage</p>
              </div>
              <h2 className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-black text-white tracking-tighter mb-6">
                Built for the<br /><span className="gold-text">Elite Level</span>
              </h2>
              <p className="text-white/35 leading-relaxed mb-8 max-w-md">
                We've reimagined the entire wellness experience from first contact to final recovery session. Every touchpoint engineered to deliver results.
              </p>
              <ul className="space-y-3 mb-10">
                {["Certified NABH physiotherapists", "AI-powered session scheduling", "Real-time recovery dashboards", "WhatsApp & push reminders"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-white/40 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#39D353] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/membership" className="btn-gold text-[0.78rem]">
                View Membership Plans <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {features.map((f) => {
                const Icon = f.icon;
                return (
                  <div key={f.title} className="premium-card rounded-lg p-5">
                    <div className="w-8 h-8 rounded bg-[#00D4FF]/8 border border-[#00D4FF]/12 flex items-center justify-center mb-4">
                      <Icon className="w-3.5 h-3.5 text-[#00D4FF]" />
                    </div>
                    <h4 className="text-white text-[0.82rem] font-black mb-2 leading-tight">{f.title}</h4>
                    <p className="text-white/25 text-[0.72rem] leading-relaxed">{f.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────── */}
      <section className="py-24 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-px bg-[#1A1A1A]" />
              <p className="label-athletic text-white/30">Member Results</p>
              <div className="w-8 h-px bg-[#1A1A1A]" />
            </div>
            <h2 className="text-[clamp(1.6rem,3.5vw,2.6rem)] font-black text-white tracking-tighter">
              Real People. Real Outcomes.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t) => (
              <div key={t.name} className="premium-card rounded-lg p-7">
                <div className="flex items-center gap-0.5 mb-5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-[#FFB800] fill-[#FFB800]" />
                  ))}
                </div>
                <p className="text-white/40 text-[0.8rem] leading-relaxed mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-[#141414] border border-[#1A1A1A] flex items-center justify-center text-[0.65rem] font-black text-white/40">
                    {t.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="text-white text-[0.8rem] font-bold">{t.name}</p>
                    <p className="text-white/25 text-[0.68rem]">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ─────────────────────────────────────── */}
      <section className="py-24 px-5 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-lg border border-[#1A1A1A] bg-[#0D0D0D] overflow-hidden px-10 py-14 text-center">
            {/* BG effects */}
            <div className="absolute inset-0 opacity-60" style={{
              backgroundImage: "repeating-linear-gradient(90deg, #39D353 0px, #39D353 1px, transparent 1px, transparent 80px)",
              opacity: 0.04,
            }} />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-[#00D4FF]/8 blur-[60px] rounded-full" />

            <p className="label-athletic text-[#00D4FF]/60 mb-4 tracking-[0.25em]">Start Today</p>
            <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-black text-white tracking-tighter mb-4">
              Your First Session<br />Is One Tap Away
            </h2>
            <p className="text-white/30 mb-10 max-w-lg mx-auto">
              Book in under 2 minutes. Cancel anytime. No commitment required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/booking" className="btn-primary px-8 py-3.5">
                Book a Session <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/membership" className="btn-neon px-8 py-3.5">
                Explore Memberships
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
