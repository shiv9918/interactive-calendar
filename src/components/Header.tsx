"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, type Easing } from "framer-motion";
import { format } from "date-fns";
import { ChevronLeft, ChevronRight, CalendarDays, ChevronDown } from "lucide-react";

interface HeaderProps {
  currentDate: Date;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
  onJumpTo: (date: Date) => void;
  direction: 1 | -1;
}

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
};

const dropdownVariants = {
  hidden: { opacity: 0, y: -8, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.18, ease: "easeOut" as Easing } },
  exit: { opacity: 0, y: -6, scale: 0.97, transition: { duration: 0.14 } },
};

export default function Header({ currentDate, onPrev, onNext, onToday, onJumpTo, direction }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [pickerYear, setPickerYear] = useState(currentDate.getFullYear());
  const ref = useRef<HTMLDivElement>(null);

  // Sync picker year when currentDate changes externally
  useEffect(() => {
    setPickerYear(currentDate.getFullYear());
  }, [currentDate]);

  // Close on outside click or Escape
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleClick);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleClick);
    };
  }, [open]);

  const handleMonthSelect = (monthIndex: number) => {
    onJumpTo(new Date(pickerYear, monthIndex, 1));
    setOpen(false);
  };

  const themeColor = "var(--theme-primary, #6366f1)";

  return (
    <div className="flex items-center justify-between px-1 sm:px-2 py-3 select-none gap-2">
      {/* Clickable Month + Year title */}
      <div ref={ref} className="relative flex items-center gap-3 overflow-visible">
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Pick month and year"
          className="flex items-center gap-1.5 group focus:outline-none"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.h2
              key={format(currentDate, "yyyy-MM")}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.28, ease: "easeInOut" }}
              className="text-lg sm:text-2xl font-bold tracking-tight text-left whitespace-nowrap"
              style={{ color: themeColor }}
            >
              <span className="hidden sm:inline">{format(currentDate, "MMMM yyyy")}</span>
              <span className="sm:hidden">{format(currentDate, "MMM yyyy")}</span>
            </motion.h2>
          </AnimatePresence>
          <span
            className="transition-transform duration-200 mt-0.5"
            style={{ color: themeColor, transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
          >
            <ChevronDown size={16} strokeWidth={2.5} />
          </span>
        </button>

        {/* Dropdown Picker */}
        <AnimatePresence>
          {open && (
            <motion.div
              variants={dropdownVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="absolute top-full left-0 mt-2 z-50 bg-white rounded-2xl shadow-2xl border border-gray-100 p-3 w-72"
              style={{ boxShadow: "0 20px 50px -10px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.04)" }}
            >
              {/* Year row */}
              <div className="flex items-center justify-between mb-3 px-1">
                <button
                  onClick={() => setPickerYear((y) => y - 1)}
                  className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-700 transition-colors"
                  aria-label="Previous year"
                >
                  <ChevronLeft size={16} />
                </button>
                <span className="text-base font-bold text-gray-800">{pickerYear}</span>
                <button
                  onClick={() => setPickerYear((y) => y + 1)}
                  className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-700 transition-colors"
                  aria-label="Next year"
                >
                  <ChevronRight size={16} />
                </button>
              </div>

              {/* Month grid 3×4 */}
              <div className="grid grid-cols-4 gap-1.5">
                {MONTHS.map((name, i) => {
                  const isActive =
                    pickerYear === currentDate.getFullYear() &&
                    i === currentDate.getMonth();
                  const isCurrentRealMonth =
                    pickerYear === new Date().getFullYear() &&
                    i === new Date().getMonth();
                  return (
                    <button
                      key={name}
                      onClick={() => handleMonthSelect(i)}
                      className={`py-2 rounded-xl text-xs font-semibold transition-all duration-150 ${
                        isActive
                          ? "text-white shadow-md scale-105"
                          : isCurrentRealMonth
                          ? "ring-2 text-gray-700 bg-gray-50"
                          : "text-gray-500 hover:bg-gray-100 hover:text-gray-800"
                      }`}
                      style={
                        isActive
                          ? { background: themeColor }
                          : {}
                      }
                    >
                      {name}
                    </button>
                  );
                })}
              </div>

              {/* Quick jump to today */}
              <div className="mt-3 pt-2.5 border-t border-gray-100 flex justify-end">
                <button
                  onClick={() => {
                    onToday();
                    setOpen(false);
                  }}
                  className="text-[11px] font-semibold px-3 py-1 rounded-lg transition-all duration-150 hover:opacity-80"
                  style={{ background: themeColor + "18", color: themeColor }}
                >
                  Jump to Today
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation buttons */}
      <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
        {/* Today button: icon-only on mobile, icon+label on sm+ */}
        <button
          onClick={onToday}
          aria-label="Go to today"
          className="flex items-center gap-1 px-2 sm:px-3 py-1.5 text-xs font-semibold rounded-lg border border-[var(--theme-primary,#6366f1)] text-[var(--theme-primary,#6366f1)] hover:bg-[var(--theme-primary,#6366f1)] hover:text-white transition-all duration-200"
        >
          <CalendarDays size={13} />
          <span className="hidden sm:inline">Today</span>
        </button>
        <button
          onClick={onPrev}
          aria-label="Previous month"
          className="p-1.5 sm:p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-[var(--theme-primary,#6366f1)] transition-all duration-200"
        >
          <ChevronLeft size={16} className="sm:hidden" />
          <ChevronLeft size={18} className="hidden sm:block" />
        </button>
        <button
          onClick={onNext}
          aria-label="Next month"
          className="p-1.5 sm:p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-[var(--theme-primary,#6366f1)] transition-all duration-200"
        >
          <ChevronRight size={16} className="sm:hidden" />
          <ChevronRight size={18} className="hidden sm:block" />
        </button>
      </div>
    </div>
  );
}
