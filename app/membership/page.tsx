import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { CheckCircle2, ArrowRight, Zap, Star, Crown, XCircle } from "lucide-react";

const plans = [
  {
    id: "basic", icon: Zap, name: "Starter", price: "₹1,999", per: "/month",
    tagline: "Begin your wellness journey",
    accent: "#ffffff",
    features:  ["4 sessions / month", "Group class access", "Basic progress tracking", "App booking"],
    excluded:  ["Personal training", "Priority booking", "AI insights", "Dedicated physio", "Home visits"],
    cta: "Get Started", tier: "base",
  },
  {
    id: "premium", icon: Star, name: "Performance", price: "₹4,499", per: "/month",
    tagline: "Engineered for results",
    accent: "#00D4FF",
    features:  ["12 sessions / month", "2 personal training sessions", "Full analytics dashboard", "Priority booking", "AI wellness insights", "WhatsApp support", "Nutrition guidance"],
    excluded:  ["Dedicated physio", "Home visits"],
    cta: "Start Performance", tier: "mid",
  },
  {
    id: "elite", icon: Crown, name: "Elite", price: "₹8,999", per: "/month",
    tagline: "No limits. No compromises.",
    accent: "#FFB800",
    features:  ["Unlimited sessions", "Dedicated physiotherapist", "4 PT sessions / month", "AI recovery planning", "24/7 priority booking", "Home visits (2/month)", "Custom nutrition plan", "Quarterly health report"],
    excluded:  [],
    cta: "Go Elite", tier: "top",
  },
];

const tierStyles: Record<string, { card: string; cta: string; accentBar: string }> = {
  base: {
    card:     "border-[#1A1A1A] bg-[#0D0D0D]",
    cta:      "btn-ghost",
    accentBar: "bg-white/10",
  },
  mid: {
    card:     "border-[#00D4FF]/20 bg-[#0D0D0D] ring-1 ring-[#00D4FF]/10",
    cta:      "btn-primary",
    accentBar: "bg-[#00D4FF]",
  },
  top: {
    card:     "border-[#FFB800]/15 bg-[#0D0D0D]",
    cta:      "btn-gold",
    accentBar: "bg-[#FFB800]",
  },
};

export default function MembershipPage() {
  return (
    <div className="min-h-screen bg-[#080808]">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-36 pb-16 px-5 sm:px-8 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#FFB800]/4 blur-[120px] rounded-full pointer-events-none" />
        <div className="relative max-w-3xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-8 bg-[#FFB800]/40" />
            <p className="label-athletic text-white/30 tracking-[0.25em]">Membership Plans</p>
            <div className="h-px w-8 bg-[#FFB800]/40" />
          </div>
          <h1 className="text-[clamp(2.5rem,7vw,5rem)] font-black text-white tracking-tighter leading-[0.9] mb-5">
            INVEST IN YOUR<br /><span className="gold-text">PERFORMANCE</span>
          </h1>
          <p className="text-white/30 text-lg max-w-xl mx-auto leading-relaxed">
            Three tiers. Zero contracts. One goal — peak performance and recovery, month after month.
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className="pb-20 px-5 sm:px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
          {plans.map((plan) => {
            const Icon = plan.icon;
            const ts = tierStyles[plan.tier];
            return (
              <div key={plan.id} className={`relative rounded-lg border overflow-hidden flex flex-col ${ts.card}`}>
                {/* Accent bar */}
                <div className={`h-0.5 ${ts.accentBar}`} />

                {plan.tier === "mid" && (
                  <div className="absolute top-0 left-0 right-0 pointer-events-none">
                    <div className="h-px bg-gradient-to-r from-transparent via-[#00D4FF]/50 to-transparent" />
                  </div>
                )}

                <div className="p-7 flex flex-col flex-1">
                  {plan.tier === "mid" && (
                    <span className="self-start text-[0.6rem] font-black uppercase tracking-[0.12em] text-[#00D4FF] bg-[#00D4FF]/8 border border-[#00D4FF]/15 px-2.5 py-1 rounded mb-4">
                      Most Popular
                    </span>
                  )}

                  <div className="w-10 h-10 rounded flex items-center justify-center mb-5" style={{ background: `${plan.accent}12`, border: `1px solid ${plan.accent}20` }}>
                    <Icon className="w-5 h-5" style={{ color: plan.accent }} />
                  </div>

                  <p className="label-athletic mb-0.5" style={{ color: plan.accent }}>{plan.name}</p>
                  <p className="text-white/20 text-[0.68rem] mb-5">{plan.tagline}</p>

                  <div className="mb-7">
                    <span className="text-[2.2rem] font-black text-white tracking-tighter leading-none">{plan.price}</span>
                    <span className="text-white/25 text-sm ml-1">{plan.per}</span>
                  </div>

                  <ul className="space-y-2.5 mb-7 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-[0.78rem] text-white/50">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: plan.accent }} />
                        {f}
                      </li>
                    ))}
                    {plan.excluded.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-[0.72rem] text-white/15 line-through">
                        <XCircle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-white/10" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Link href="/booking" className={`${ts.cta} w-full justify-center`}>
                    {plan.cta} <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-16 px-5 sm:px-8 border-t border-[#0F0F0F] bg-[#0A0A0A]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <p className="label-athletic text-white/25 mb-2">Flexibility</p>
            <h2 className="text-2xl font-black text-white tracking-tight">Add-On Services</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { name: "Extra Session",     price: "₹400",    desc: "One-off top-up" },
              { name: "Nutrition Plan",    price: "₹999/mo", desc: "Custom diet by nutritionist" },
              { name: "Home Visit",        price: "₹1,200",  desc: "Physio or trainer at home" },
              { name: "Body Composition",  price: "₹500",    desc: "DEXA scan + report" },
            ].map((a) => (
              <div key={a.name} className="premium-card rounded-lg p-5 text-center">
                <p className="text-white font-black text-[0.85rem] mb-1">{a.name}</p>
                <p className="gradient-text font-black text-sm mb-1.5">{a.price}</p>
                <p className="text-white/25 text-[0.68rem]">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-5 sm:px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-black text-white tracking-tight text-center mb-10">Common Questions</h2>
          <div className="space-y-3">
            {[
              { q: "Can I change plans anytime?", a: "Yes — upgrades and downgrades take effect from the next billing cycle. Manage everything in the app." },
              { q: "Any long-term contract?", a: "No contracts, no lock-ins. All plans are month-to-month. Cancel anytime with no penalty." },
              { q: "Do unused sessions roll over?", a: "Starter and Performance sessions expire monthly. Elite is unlimited — no rollover needed." },
              { q: "What's included in a home visit?", a: "2 home visits/month for Elite members — certified physio or trainer within a 10 km radius." },
            ].map((faq) => (
              <div key={faq.q} className="premium-card rounded-lg p-5">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#00D4FF] shadow-[0_0_6px_rgba(0,212,255,0.8)]" />
                  <h4 className="text-white font-bold text-[0.82rem]">{faq.q}</h4>
                </div>
                <p className="text-white/30 text-[0.75rem] leading-relaxed pl-4">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
