"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { bookingMonths, timeSlots } from "@/data/consultation";
import { cn } from "@/lib/cn";

export type Booking = {
  monthIndex: number;
  day: number;
  slot: string | null;
};

type BookingCalendarProps = {
  value: Booking;
  onChange: (next: Booking) => void;
  disabled?: boolean;
};

const weekdays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const monthName = (year: number, month: number) =>
  new Date(year, month, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" });

export function formatBooking(b: Booking) {
  const m = bookingMonths[b.monthIndex];
  const date = new Date(m.year, m.month, b.day);
  return date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
}

/** Month grid + time slots. Weekdays in the bookable range are selectable. */
export function BookingCalendar({ value, onChange, disabled }: BookingCalendarProps) {
  const m = bookingMonths[value.monthIndex];
  const leading = new Date(m.year, m.month, 1).getDay();
  const daysInMonth = new Date(m.year, m.month + 1, 0).getDate();
  const isAvailable = (day: number) => {
    const dow = new Date(m.year, m.month, day).getDay();
    return dow >= 1 && dow <= 5 && day >= m.firstDay && day <= m.lastDay;
  };

  const goMonth = (delta: number) => {
    const monthIndex = value.monthIndex + delta;
    const target = bookingMonths[monthIndex];
    let day = target.firstDay;
    while (day <= target.lastDay && ![1, 2, 3, 4, 5].includes(new Date(target.year, target.month, day).getDay())) day += 1;
    onChange({ monthIndex, day, slot: null });
  };

  const navButton = "inline-flex size-9 items-center justify-center rounded-8 border border-slate-200 bg-white text-slate-700 disabled:cursor-default disabled:text-slate-400";

  return (
    <div className="overflow-hidden rounded-16 border border-slate-200">
      <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-3.5 py-2.5 text-12 text-slate-500">
        <span>Scheduling embed · Calendly / HubSpot</span>
        <span>Eastern Time (US &amp; Canada)</span>
      </div>
      <div className="flex flex-wrap">
        <div className="min-w-0 flex-[1_1_280px] p-4">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="font-semibold" aria-live="polite">
              {monthName(m.year, m.month)}
            </span>
            <span className="flex gap-1">
              <button
                type="button"
                aria-label="Previous month"
                className={navButton}
                disabled={disabled || value.monthIndex === 0}
                onClick={() => goMonth(-1)}
              >
                <ChevronLeft aria-hidden="true" size={16} />
              </button>
              <button
                type="button"
                aria-label="Next month"
                className={navButton}
                disabled={disabled || value.monthIndex === bookingMonths.length - 1}
                onClick={() => goMonth(1)}
              >
                <ChevronRight aria-hidden="true" size={16} />
              </button>
            </span>
          </div>
          <div aria-hidden="true" className="mb-1 grid grid-cols-7 gap-1 text-center text-12 text-slate-500">
            {weekdays.map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: leading }, (_, i) => (
              <span key={`blank-${i}`} aria-hidden="true" />
            ))}
            {Array.from({ length: daysInMonth }, (_, i) => {
              const day = i + 1;
              const selected = day === value.day;
              if (!isAvailable(day)) {
                return (
                  <span key={day} aria-hidden="true" className="flex h-9.5 items-center justify-center text-14 tabular-nums text-slate-400">
                    {day}
                  </span>
                );
              }
              return (
                <button
                  key={day}
                  type="button"
                  disabled={disabled}
                  aria-pressed={selected}
                  aria-label={new Date(m.year, m.month, day).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
                  onClick={() => onChange({ ...value, day, slot: null })}
                  className={cn(
                    "h-9.5 rounded-full border-none text-14 font-semibold tabular-nums transition-colors",
                    selected ? "bg-indigo-600 text-white" : "bg-indigo-50 text-indigo-800 hover:bg-indigo-100",
                  )}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
        <div className="min-w-0 flex-[1_1_180px] border-l border-slate-100 p-4">
          <div className="mb-2.5 text-14 font-semibold">{formatBooking(value)}</div>
          <div role="group" aria-label="Available times" className="flex max-h-75 flex-col gap-2 overflow-y-auto">
            {timeSlots.map((slot) => {
              const selected = slot === value.slot;
              return (
                <button
                  key={slot}
                  type="button"
                  disabled={disabled}
                  aria-pressed={selected}
                  onClick={() => onChange({ ...value, slot })}
                  className={cn(
                    "min-h-11 rounded-10 text-14 font-semibold tabular-nums transition-colors",
                    selected
                      ? "border-[1.5px] border-indigo-600 bg-indigo-600 text-white"
                      : "border border-indigo-200 bg-white text-indigo-800 hover:border-indigo-400",
                  )}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
