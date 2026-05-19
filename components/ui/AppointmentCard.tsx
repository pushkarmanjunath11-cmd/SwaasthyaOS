import { cn, formatTime, getInitials, STATUS_COLORS } from "@/lib/utils";
import { Clock, User, Stethoscope, Bell } from "lucide-react";
import type { Booking } from "@/types/database";

interface AppointmentCardProps {
  booking: Booking;
  compact?: boolean;
  showReminder?: boolean;
}

export default function AppointmentCard({ booking, compact, showReminder }: AppointmentCardProps) {
  const isUpcoming =
    new Date(`${booking.booking_date}T${booking.booking_time}`) > new Date() &&
    booking.status !== "cancelled";

  return (
    <div className={cn("rounded-xl border border-[#1E1E2A] bg-[#16161E] card-hover p-4", compact ? "p-3" : "p-4")}>
      <div className="flex items-start gap-3">
        {/* Avatar */}
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-sky-500/30 to-blue-600/30 border border-sky-500/20 flex items-center justify-center shrink-0">
          <span className="text-xs font-bold text-sky-400">{getInitials(booking.customer_name)}</span>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <p className="text-sm font-semibold text-white truncate">{booking.customer_name}</p>
            <div className="flex items-center gap-1.5 shrink-0">
              {showReminder && isUpcoming && (
                <span className="w-4 h-4 rounded-full bg-amber-400/20 flex items-center justify-center">
                  <Bell className="w-2.5 h-2.5 text-amber-400" />
                </span>
              )}
              <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-full border", STATUS_COLORS[booking.status])}>
                {booking.status}
              </span>
            </div>
          </div>

          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="flex items-center gap-1 text-xs text-slate-500">
              <Stethoscope className="w-3 h-3" />
              {booking.service}
            </span>
            <span className="flex items-center gap-1 text-xs text-slate-500">
              <User className="w-3 h-3" />
              {booking.staff_name}
            </span>
            <span className="flex items-center gap-1 text-xs text-slate-500">
              <Clock className="w-3 h-3" />
              {formatTime(booking.booking_time)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
