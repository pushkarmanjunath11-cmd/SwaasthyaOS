import { cn, formatTime, getInitials } from "@/lib/utils";
import { Clock, User, Zap, Bell } from "lucide-react";
import type { Booking } from "@/types/database";

interface AppointmentCardProps {
  booking: Booking;
  compact?: boolean;
  showReminder?: boolean;
}

const statusConfig: Record<string, { label: string; dot: string; text: string; bg: string }> = {
  confirmed: { label: "Confirmed", dot: "bg-[#39D353] shadow-[0_0_6px_rgba(57,211,83,0.7)]",  text: "text-[#39D353]",  bg: "bg-[#39D353]/8" },
  pending:   { label: "Pending",   dot: "bg-[#FFB800] shadow-[0_0_6px_rgba(255,184,0,0.7)]",  text: "text-[#FFB800]",  bg: "bg-[#FFB800]/8" },
  cancelled: { label: "Cancelled", dot: "bg-[#FF3B3B] shadow-[0_0_6px_rgba(255,59,59,0.7)]",  text: "text-[#FF3B3B]",  bg: "bg-[#FF3B3B]/8" },
  completed: { label: "Done",      dot: "bg-[#00D4FF] shadow-[0_0_6px_rgba(0,212,255,0.7)]",  text: "text-[#00D4FF]",  bg: "bg-[#00D4FF]/8" },
};

export default function AppointmentCard({ booking, compact, showReminder }: AppointmentCardProps) {
  const s = statusConfig[booking.status] ?? statusConfig.pending;
  const isUpcoming = new Date(`${booking.booking_date}T${booking.booking_time}`) > new Date() && booking.status !== "cancelled";

  return (
    <div className={cn("premium-card rounded-lg flex items-center gap-3 group", compact ? "p-3" : "p-4")}>
      {/* Avatar */}
      <div className="w-9 h-9 rounded bg-[#151515] border border-[#1A1A1A] flex items-center justify-center text-[0.7rem] font-black text-white/50 shrink-0">
        {getInitials(booking.customer_name)}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-1">
          <p className="text-[0.82rem] font-bold text-white truncate">{booking.customer_name}</p>
          <div className="flex items-center gap-2 shrink-0">
            {showReminder && isUpcoming && (
              <Bell className="w-3 h-3 text-[#FFB800]" />
            )}
            <span className={cn("text-[0.6rem] font-black uppercase tracking-[0.1em] px-2 py-0.5 rounded flex items-center gap-1.5", s.text, s.bg)}>
              <span className={cn("w-1.5 h-1.5 rounded-full", s.dot)} />
              {s.label}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="flex items-center gap-1 text-[0.68rem] text-white/30 font-medium">
            <Zap className="w-2.5 h-2.5" />
            {booking.service}
          </span>
          <span className="flex items-center gap-1 text-[0.68rem] text-white/20">
            <User className="w-2.5 h-2.5" />
            {booking.staff_name}
          </span>
          <span className="flex items-center gap-1 text-[0.68rem] text-white/20">
            <Clock className="w-2.5 h-2.5" />
            {formatTime(booking.booking_time)}
          </span>
        </div>
      </div>
    </div>
  );
}
