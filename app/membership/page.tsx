import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { CheckCircle2, ArrowRight, Zap, Star, Crown, Sparkles } from "lucide-react";

const plans = [
  {
    id: "basic",
    icon: Zap,
    name: "Basic",
    price: "₹1,999",
    per: "/month",
    tagline: "Perfect for getting started",
    color: "slate",
    features: [
      "4 sessions per month",
      "Access to group classes",
      "Basic progress tracking",
      "App-based booking",
      "Email support",
    ],
    excluded: ["Personal training sessions", "Priority booking", "AI wellness insights", "Dedicated therapist"],
    cta: "Get Started",
    popular: false,
  },
  {
    id: "premium",
    icon: Star,
    name: "Premium",
    price: "₹4,499",
    per: "/month",
    tagline: "Most popular — best value",
    color: "sky",
    features: [
      "12 sessions per month",
      "2 personal training sessions",
      "Full progress dashboard",
      "Priority booking",
      "AI wellness insights",
      "WhatsApp support",
      "Nutrition guidance",
    ],
    excluded: ["Dedicated therapist", "Home visit sessions"],
    cta: "Start Premium",
    popular: true,
  },
  {
    id: "elite",
    icon: Crown,
    name: "Elite",
    price: "₹8,999",
    per: "/month",
    tagline: "Unlimited access, personal care",
    color: "amber",
    features: [
      "Unlimited sessions",
      "Dedicated physiotherapist",
      "4 personal training sessions",
      "AI-powered recovery plan",
      "Priority 24/7 booking",
      "Home visit (2/month)",
      "Nutrition + diet plan",
      "Quarterly health report",
    ],
    excluded: [],
    cta: "Go Elite",
    popular: false,
  },
];

const colorMap: Record<string, { ring: string; badge: string; check: string; btn: string; iconBg: string }> = {
  slate: {
    ring: "border-[#1E1E2A]",
    badge: "bg-slate-400/10 text-slate-400",
    check: "text-slate-400",
    btn: "btn-ghost",
    iconBg: "bg-slate-400/10 text-slate-400",
  },
  sky: {
    ring: "border-sky-500/30 ring-1 ring-sky-500/20",
    badge: "bg-sky-500 text-white",
    check: "text-sky-400",
    btn: "btn-primary",
    iconBg: "bg-sky-400/10 text-sky-400",
  },
  amber: {
    ring: "border-amber-500/20",
    badge: "bg-amber-400/10 text-amber-400",
    check: "text-amber-400",
    btn: "bg-gradient-to-br from-amber-500 to-orange-500 text-white btn-primary",
    iconBg: "bg-amber-400/10 text-amber-400",
  },
};

const faqs = [
  { q: "Can I upgrade or downgrade my plan anytime?", a: "Yes. Plan changes take effect from the next billing cycle. You can manage everything from the app." },
  { q: "Is there a long-term contract?", a: "No contracts. All plans are month-to-month. Cancel anytime with no penalty." },
  { q: "Do unused sessions roll over?", a: "Unused sessions on Basic and Premium plans expire at month-end. Elite is unlimited — no rollover needed." },
  { q: "What's included in a home visit?", a: "Elite members get 2 home visits per month by a certified physiotherapist or trainer within a 10 km radius." },
];

export default function MembershipPage() {
  return (
    <div className="min-h-screen bg-[#0F0F14]">
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-14 px-4 sm:px-6 lg:px-8 text-center hero-bg">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-medium mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            Membership Plans
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Invest in Your <span className="gradient-text">Wellbeing</span>
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed">
            Flexible plans that fit your goals and budget. No hidden charges — just results.
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className="py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => {
            const Icon = plan.icon;
            const c = colorMap[plan.color];
            return (
              <div key={plan.id} className={`relative rounded-2xl border bg-[#16161E] p-7 flex flex-col card-hover ${c.ring}`}>
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[10px] font-bold bg-gradient-to-r from-sky-500 to-blue-600 text-white whitespace-nowrap">
                    Most Popular
                  </span>
                )}

                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${c.iconBg}`}>
                  <Icon className="w-5 h-5" />
                </div>

                <h2 className="text-xl font-bold text-white mb-0.5">{plan.name}</h2>
                <p className="text-xs text-slate-500 mb-5">{plan.tagline}</p>

                <div className="mb-6">
                  <span className="text-3xl font-black text-white">{plan.price}</span>
                  <span className="text-slate-500 text-sm">{plan.per}</span>
                </div>

                <ul className="space-y-2.5 mb-6 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${c.check}`} />
                      {f}
                    </li>
                  ))}
                  {plan.excluded.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-slate-600 line-through">
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-slate-700" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link href="/booking" className={`${c.btn} w-full justify-center`}>
                  {plan.cta} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 bg-[#16161E]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-white text-center mb-8">Add-On Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: "Extra Session", price: "₹400", desc: "One-off top-up session" },
              { name: "Nutrition Plan", price: "₹999/mo", desc: "Custom diet plan by nutritionist" },
              { name: "Home Visit", price: "₹1,200", desc: "Physio or trainer at your door" },
              { name: "Body Composition", price: "₹500", desc: "DEXA scan + analysis report" },
            ].map((a) => (
              <div key={a.name} className="p-4 rounded-xl border border-[#1E1E2A] bg-[#0F0F14] card-hover text-center">
                <p className="text-white font-semibold text-sm mb-1">{a.name}</p>
                <p className="text-sky-400 font-bold mb-2">{a.price}</p>
                <p className="text-slate-500 text-xs">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="rounded-xl border border-[#1E1E2A] bg-[#16161E] p-5">
                <h4 className="text-white font-semibold text-sm mb-2">{faq.q}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
