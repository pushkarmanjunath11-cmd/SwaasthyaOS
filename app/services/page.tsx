import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  Heart, Dumbbell, Brain, Activity, Waves, Zap,
  ArrowRight, Clock, CheckCircle2, ChevronRight,
} from "lucide-react";

const services = [
  {
    icon: Heart, tag: "Physiotherapy", title: "Clinical Rehabilitation",
    desc: "Evidence-based physiotherapy for musculoskeletal conditions, post-surgical recovery, and chronic pain. Manual therapy, dry needling, and exercise rehab.",
    duration: "45–60 min", price: "₹1,200",
    accent: "#FF3B3B", bar: "bg-[#FF3B3B]",
    tags: ["Pain Management", "Rehab", "Sports Injury", "Post-Surgery"],
    popular: true,
  },
  {
    icon: Dumbbell, tag: "Performance", title: "Personal Training",
    desc: "Bespoke 1-on-1 programming calibrated to your physiology and goals. Strength, conditioning, body recomposition, or athletic performance.",
    duration: "60 min", price: "₹900",
    accent: "#FFB800", bar: "bg-[#FFB800]",
    tags: ["Strength", "Conditioning", "Body Recomp", "Athletic"],
    popular: false,
  },
  {
    icon: Activity, tag: "Recovery", title: "Sports Recovery",
    desc: "Full-spectrum sports recovery — deep tissue massage, cupping, TENS therapy, and percussion. Designed for athletes who can't afford downtime.",
    duration: "30–60 min", price: "₹800",
    accent: "#00D4FF", bar: "bg-[#00D4FF]",
    tags: ["Massage", "Cupping", "TENS", "DOMS Relief"],
    popular: false,
  },
  {
    icon: Brain, tag: "Wellness", title: "Mental Performance",
    desc: "Guided mindfulness, HRV breathwork, and cognitive stress-management. Purpose-built for high-performance professionals and burnout recovery.",
    duration: "45 min", price: "₹700",
    accent: "#A78BFA", bar: "bg-[#A78BFA]",
    tags: ["Mindfulness", "HRV", "Stress", "Sleep Coaching"],
    popular: false,
  },
  {
    icon: Waves, tag: "Yoga", title: "Therapeutic Yoga",
    desc: "Medical yoga targeting specific conditions — PCOD, hypertension, lumbar issues. Small-group and private sessions with certified yoga therapists.",
    duration: "60 min", price: "₹600",
    accent: "#39D353", bar: "bg-[#39D353]",
    tags: ["Back Pain", "Flexibility", "Breathwork", "Group"],
    popular: false,
  },
  {
    icon: Zap, tag: "Electrotherapy", title: "Advanced Modalities",
    desc: "IFT, ultrasound, TENS, laser therapy — precision electrotherapy administered by senior physiotherapists using clinical-grade equipment.",
    duration: "20–30 min", price: "₹500",
    accent: "#FF8C00", bar: "bg-[#FF8C00]",
    tags: ["IFT", "Ultrasound", "Laser", "TENS"],
    popular: false,
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#080808]">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-36 pb-20 px-5 sm:px-8 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/3 w-[500px] h-[300px] bg-[#FF3B3B]/4 blur-[100px] rounded-full" />
          <div className="absolute top-1/4 right-1/4 w-[400px] h-[200px] bg-[#FFB800]/4 blur-[80px] rounded-full" />
        </div>
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="turf-bar" />
            <p className="label-athletic text-white/30 tracking-[0.25em]">Six Disciplines</p>
            <div className="turf-bar" />
          </div>
          <h1 className="text-[clamp(2.5rem,7vw,5rem)] font-black text-white tracking-tighter leading-[0.9] mb-5">
            WORLD-CLASS<br /><span className="gradient-text">SERVICES</span>
          </h1>
          <p className="text-white/30 text-lg max-w-xl mx-auto leading-relaxed">
            Six specialised disciplines under one roof, delivered by certified professionals using evidence-based clinical protocols.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="pb-20 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((svc) => {
            const Icon = svc.icon;
            return (
              <div key={svc.title} className={`relative premium-card rounded-lg overflow-hidden group ${svc.popular ? "ring-1 ring-[#00D4FF]/20" : ""}`}>
                {svc.popular && (
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00D4FF]/60 to-transparent" />
                )}

                {/* Top accent bar */}
                <div className={`h-0.5 w-full ${svc.bar} opacity-50`} />

                <div className="p-7">
                  {svc.popular && (
                    <span className="inline-flex items-center text-[0.6rem] font-black uppercase tracking-[0.12em] text-[#00D4FF] bg-[#00D4FF]/8 border border-[#00D4FF]/15 px-2.5 py-1 rounded mb-4">
                      Most Popular
                    </span>
                  )}

                  <div className="flex items-start justify-between mb-6">
                    <div className="w-11 h-11 rounded flex items-center justify-center" style={{ background: `${svc.accent}10`, border: `1px solid ${svc.accent}20` }}>
                      <Icon className="w-5 h-5" style={{ color: svc.accent }} />
                    </div>
                    <ChevronRight className="w-4 h-4 text-white/10 group-hover:text-white/30 transition-colors" />
                  </div>

                  <p className="label-athletic mb-1" style={{ color: svc.accent }}>{svc.tag}</p>
                  <h3 className="text-white font-black text-[1rem] mb-3 leading-tight">{svc.title}</h3>
                  <p className="text-white/30 text-[0.78rem] leading-relaxed mb-5">{svc.desc}</p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {svc.tags.map((tag) => (
                      <span key={tag} className="text-[0.6rem] font-bold uppercase tracking-wider px-2 py-0.5 rounded border border-[#1A1A1A] text-white/25">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-5 border-t border-[#141414]">
                    <div>
                      <p className="text-white font-black text-[1.1rem] leading-none">{svc.price}</p>
                      <p className="text-white/20 text-[0.65rem] mt-0.5 flex items-center gap-1">
                        <Clock className="w-2.5 h-2.5" /> {svc.duration}
                      </p>
                    </div>
                    <Link href="/booking" className="btn-neon py-2 px-4 text-[0.68rem]">
                      Book <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Trust bar */}
      <section className="py-16 px-5 sm:px-8 border-t border-[#0F0F0F] bg-[#0A0A0A]">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[#141414] rounded-lg overflow-hidden">
            {[
              { label: "NABH Certified", sub: "Nationally accredited" },
              { label: "45+ Specialists", sub: "Across 6 disciplines" },
              { label: "4.9 / 5 Rating",  sub: "2,400+ reviews" },
              { label: "6 AM – 10 PM",   sub: "7 days a week" },
            ].map(({ label, sub }) => (
              <div key={label} className="bg-[#0A0A0A] py-8 px-5 text-center">
                <p className="text-white font-black text-sm tracking-tight mb-1">{label}</p>
                <p className="text-white/25 text-[0.68rem] uppercase tracking-wider">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
