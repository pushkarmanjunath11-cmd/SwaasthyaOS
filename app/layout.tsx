import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Swaasthya OS — AI-Powered Fitness & Physio Platform",
  description: "The intelligent operating system for modern fitness centers and physiotherapy clinics.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-[#0F0F14] text-white antialiased">{children}</body>
    </html>
  );
}
