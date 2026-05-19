import Link from "next/link";
import { Activity, Globe, Share2, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[#1E1E2A] bg-[#0F0F14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center shadow-[0_0_12px_rgba(14,165,233,0.3)]">
                <Activity className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-white text-sm tracking-wide">
                SWAASTHYA<span className="gradient-text"> OS</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-sm">
              AI-powered operating system for modern fitness centers and physiotherapy clinics. Streamline operations, delight clients.
            </p>
            <div className="flex items-center gap-3 mt-5">
              {[Globe, Share2, MessageCircle].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 rounded-lg bg-[#1E1E2A] flex items-center justify-center text-slate-500 hover:text-sky-400 hover:bg-sky-400/10 transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Platform</h4>
            <ul className="space-y-2.5">
              {["Services", "Booking", "Membership", "Dashboard"].map((item) => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase()}`} className="text-slate-500 text-sm hover:text-sky-400 transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Contact</h4>
            <ul className="space-y-2.5 text-slate-500 text-sm">
              <li>info@swaasthyaos.com</li>
              <li>+91 98765 43210</li>
              <li>Mon – Sat, 6 AM – 10 PM</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#1E1E2A] mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-xs">© 2025 Swaasthya OS. All rights reserved.</p>
          <div className="flex items-center gap-4 text-slate-600 text-xs">
            <a href="#" className="hover:text-slate-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
