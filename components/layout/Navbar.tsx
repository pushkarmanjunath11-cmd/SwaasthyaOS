"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/booking", label: "Book" },
  { href: "/membership", label: "Membership" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
      scrolled ? "glass" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-[68px]">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-8 h-8">
              <div className="absolute inset-0 rounded bg-[#00D4FF]/20 blur-sm group-hover:blur-md transition-all" />
              <div className="relative w-8 h-8 rounded bg-[#080808] border border-[#00D4FF]/40 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[#00D4FF] shadow-[0_0_8px_rgba(0,212,255,0.8)]" />
              </div>
            </div>
            <div>
              <span className="font-black text-white text-sm tracking-[0.18em] uppercase">Swaasthya</span>
              <span className="font-black text-[0.65rem] tracking-[0.3em] uppercase gradient-text ml-1">OS</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.12em] transition-all duration-200 rounded",
                  pathname === link.href
                    ? "text-[#00D4FF]"
                    : "text-white/40 hover:text-white/80"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <Link href="/dashboard" className="btn-ghost py-2 px-4 text-[0.7rem]">
              <Zap className="w-3 h-3" />
              Dashboard
            </Link>
            <Link href="/booking" className="btn-primary py-2 px-5 text-[0.7rem]">
              Book Session
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 text-white/40 hover:text-white transition-colors"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden glass border-t border-white/5 px-5 py-5 space-y-1 animate-fade-in">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={cn(
                "block px-4 py-3 text-[0.75rem] font-semibold uppercase tracking-[0.14em] rounded transition-all",
                pathname === link.href ? "text-[#00D4FF]" : "text-white/40 hover:text-white"
              )}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-4 flex flex-col gap-2">
            <Link href="/dashboard" onClick={() => setOpen(false)} className="btn-ghost justify-center">
              <Zap className="w-3.5 h-3.5" /> Dashboard
            </Link>
            <Link href="/booking" onClick={() => setOpen(false)} className="btn-primary justify-center">
              Book Session
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
