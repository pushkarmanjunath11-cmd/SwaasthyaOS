import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  Heart, Dumbbell, Brain, Activity, Waves, Zap,
  ArrowRight, Clock, Users, Star, CheckCircle2,
} from "lucide-react";

const services = [
  {
    icon: Heart,
    title: "Physiotherapy",
    subtitle: "Clinical Rehabilitation",
    desc: "Evidence-based physiotherapy for musculoskeletal conditions, post-surgical recovery, and chronic pain management. Our certified physiotherapists use the latest manual therapy and exercise rehabilitation techniques.",
    duration: "45–60 min",
    price: "₹1,200",
    tags: ["Pain Management", "Rehabilitation", "Sports Injury", "Post-Surgery"],
    color: "rose",
    popular: true,
  },
  {
    icon: Dumbbell,
    title: "Personal Training",
    subtitle: "One-on-One Coaching",
    desc: "Bespoke fitness programming designed around your goals, fitness level, and lifestyle. Strength, conditioning, weight loss, or athletic performance — our trainers deliver measurable results.",
    duration: "60 min",
    price: "₹900",
    tags: ["Strength", "Conditioning", "Weight Loss", "Athletic Performance"],
    color: "amber",
    popular: false,
  },
  {
    icon: Activity,
    title: "Sports Recovery",
    subtitle: "Athlete Recovery Protocol",
    desc: "Comprehensive sports massage, foam rolling, and recovery modalities (cupping, TENS, ultrasound) to accelerate healing, reduce DOMS, and keep athletes performing at peak.",
    duration: "30–60 min",
    price: "₹800",
    tags: ["Massage", "Cupping", "TENS Therapy", "DOMS Relief"],
    color: "sky",
    popular: false,
  },
  {
    icon: Brain,
    title: "Mental Wellness",
    subtitle: "Mind-Body Balance",
    desc: "Guided mindfulness sessions, breathing exercises, and stress management coaching. Designed for professionals dealing with burnout, anxiety, or sleep disruption.",
    duration: "45 min",
    price: "₹700",
    tags: ["Mindfulness", "Breathing", "Stress Relief", "Sleep Health"],
    color: "violet",
    popular: false,
  },
  {
    icon: Waves,
    title: "Yoga Therapy",
    subtitle: "Therapeutic Yoga",
    desc: "Medical yoga targeting specific health conditions — back pain, PCOD, hypertension, and more. Small-group and private sessions led by certified yoga therapists.",
    duration: "60 min",
    price: "₹600",
    tags: ["Back Pain", "Flexibility", "Breathwork", "Group/Private"],
    color: "emerald",
    popular: false,
  },
  {
    icon: Zap,
    title: "Electrotherapy",
    subtitle: "Advanced Modalities",
    desc: "TENS, IFT, ultrasound therapy, and laser therapy administered by trained physiotherapists for acute and chronic conditions. Precise, data-driven treatment protocols.",
    duration: "20–30 min",
    price: "₹500",
    tags: ["TENS", "IFT", "Ultrasound", "Laser Therapy"],
    color: "orange",
    popular: false,
  },
];

const colorMap: Record<string, { badge: string; icon: string; border: string; glow: string }> = {
  rose:    { badge: "bg-rose-400/10 text-rose-400 border-rose-400/20",    icon: "text-rose-400 bg-rose-400/10",    border: "border-rose-500/20",    glow: "hover:shadow-[0_0_30px_rgba(244,63,94,0.1)]" },
  amber:   { badge: "bg-amber-400/10 text-amber-400 border-amber-400/20", icon: "text-amber-400 bg-amber-400/10", border: "border-amber-500/20",   glow: "hover:shadow-[0_0_30px_rgba(245,158,11,0.1)]" },
  sky:     { badge: "bg-sky-400/10 text-sky-400 border-sky-400/20",       icon: "text-sky-400 bg-sky-400/10",     border: "border-sky-500/20",     glow: "hover:shadow-[0_0_30px_rgba(14,165,233,0.1)]" },
  violet:  { badge: "bg-violet-400/10 text-violet-400 border-violet-400/20", icon: "text-violet-400 bg-violet-400/10", border: "border-violet-500/20", glow: "hover:shadow-[0_0_30px_rgba(167,139,250,0.1)]" },
  emerald: { badge: "bg-emerald-400/10 text-emerald-400 border-emerald-400/20", icon: "text-emerald-400 bg-emerald-400/10", border: "border-emerald-500/20", glow: "hover:shadow-[0_0_30px_rgba(52,211,153,0.1)]" },
  orange:  { badge: "bg-orange-400/10 text-orange-400 border-orange-400/20", icon: "text-orange-400 bg-orange-400/10", border: "border-orange-500/20", glow: "hover:shadow-[0_0_30px_rgba(251,146,60,0.1)]" },
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#0F0F14]">
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 text-center hero-bg">
        <div className="max-w-3xl mx-auto">
          <p className="text-sky-400 text-sm font-semibold uppercase tracking-widest mb-3">Our Services</p>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Expert Care,{" "}
            <span className="gradient-text">Every Session</span>
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed">
            Six specialised disciplines under one roof, delivered by certified professionals using evidence-based protocols.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc) => {
            const Icon = svc.icon;
            const c = colorMap[svc.color];
            return (
              <div key={svc.title} className={`relative rounded-2xl border border-[#1E1E2A] bg-[#16161E] p-6 card-hover transition-all ${c.glow} ${svc.popular ? "ring-1 ring-sky-500/30" : ""}`}>
                {svc.popular && (
                  <span className="absolute -top-3 left-5 px-3 py-0.5 rounded-full text-[10px] font-bold bg-gradient-to-r from-sky-500 to-blue-600 text-white">
                    Most Popular
                  </span>
                )}

                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${c.icon}`}>
                  <Icon className="w-5 h-5" />
                </div>

                <div className="mb-3">
                  <h3 className="text-lg font-bold text-white">{svc.title}</h3>
                  <p className="text-xs text-slate-500">{svc.subtitle}</p>
                </div>

                <p className="text-slate-400 text-sm leading-relaxed mb-4">{svc.desc}</p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {svc.tags.map((tag) => (
                    <span key={tag} className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${c.badge}`}>
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#1E1E2A]">
                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{svc.duration}</span>
                    <span className="font-semibold text-white text-sm">{svc.price}<span className="text-slate-500 font-normal">/session</span></span>
                  </div>
                  <Link href="/booking" className="btn-primary text-xs py-2 px-4">
                    Book <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#16161E]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-3">Why Our Members Trust Us</h2>
          <p className="text-slate-500 mb-10">A commitment to evidence-based, outcome-driven healthcare.</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: CheckCircle2, label: "NABH Certified", sub: "Nationally accredited" },
              { icon: Users, label: "45+ Specialists", sub: "In 6 disciplines" },
              { icon: Star, label: "4.9 / 5 Rating", sub: "From 2,400+ reviews" },
              { icon: Clock, label: "6 AM – 10 PM", sub: "7 days a week" },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} className="p-4 rounded-xl border border-[#1E1E2A] bg-[#0F0F14]">
                <Icon className="w-6 h-6 text-sky-400 mx-auto mb-2" />
                <p className="text-white text-sm font-semibold">{label}</p>
                <p className="text-slate-500 text-xs mt-0.5">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
