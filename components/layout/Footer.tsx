import Link from "next/link";
import { Globe, Share2, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[#141414] bg-[#080808]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-5">
              <div className="relative w-8 h-8">
                <div className="absolute inset-0 rounded bg-[#00D4FF]/20 blur-sm" />
                <div className="relative w-8 h-8 rounded bg-[#080808] border border-[#00D4FF]/40 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-[#00D4FF] shadow-[0_0_8px_rgba(0,212,255,0.8)]" />
                </div>
              </div>
              <span className="font-black text-white text-sm tracking-[0.18em] uppercase">
                Swaasthya<span className="gradient-text ml-1">OS</span>
              </span>
            </div>

            <p className="text-white/30 text-sm leading-relaxed max-w-sm mb-6">
              The AI-powered operating system for elite fitness centers and physiotherapy clinics. Where performance meets recovery.
            </p>

            {/* Tagline */}
            <div className="turf-bar mb-4" />
            <p className="label-athletic text-[#39D353]/60">Train. Recover. Perform.</p>

            <div className="flex items-center gap-2.5 mt-5">
              {[Globe, Share2, MessageCircle].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 rounded border border-[#1A1A1A] flex items-center justify-center text-white/20 hover:text-[#00D4FF] hover:border-[#00D4FF]/30 transition-all">
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="label-athletic mb-5">Platform</p>
            <ul className="space-y-3">
              {["Services", "Booking", "Membership", "Dashboard"].map((item) => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase()}`} className="text-white/30 text-sm hover:text-white/70 transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label-athletic mb-5">Contact</p>
            <ul className="space-y-3 text-white/30 text-sm">
              <li className="hover:text-white/60 transition-colors cursor-default">info@swaasthyaos.com</li>
              <li className="hover:text-white/60 transition-colors cursor-default">+91 98765 43210</li>
              <li>Mon – Sat, 6 AM – 10 PM</li>
            </ul>
          </div>
        </div>

        <div className="neon-line my-10 opacity-30" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/15 text-xs tracking-wider uppercase">© 2025 Swaasthya OS. All rights reserved.</p>
          <div className="flex items-center gap-5 text-white/15 text-xs uppercase tracking-wider">
            <a href="#" className="hover:text-white/40 transition-colors">Privacy</a>
            <a href="#" className="hover:text-white/40 transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
