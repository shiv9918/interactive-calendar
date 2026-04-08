"use client";

import { memo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";
import { getHoliday } from "@/lib/holidays";
import { isWeekend } from "@/lib/dateUtils";

interface DayCellProps {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  isStart: boolean;
  isEnd: boolean;
  isInRange: boolean;
  onClick: (date: Date) => void;
  animDelay?: number;
}

const DayCell = memo(function DayCell({
  date,
  isCurrentMonth,
  isToday,
  isStart,
  isEnd,
  isInRange,
  onClick,
  animDelay = 0,
}: DayCellProps) {
  const holiday = getHoliday(date);
  const weekend = isWeekend(date);
  const dayNum = format(date, "d");
  const isSelected = isStart || isEnd;
  const [ripple, setRipple] = useState(false);

  const handleClick = () => {
    setRipple(false);
    requestAnimationFrame(() => {
      setRipple(true);
      setTimeout(() => setRipple(false), 600);
    });
    onClick(date);
  };

  const containerClasses = [
    "relative flex flex-col items-center justify-center h-10 w-full cursor-pointer select-none group",
    isInRange && !isStart && !isEnd ? "bg-[var(--theme-primary-light,#e0e7ff)]" : "",
    !isCurrentMonth ? "opacity-25" : "",
  ].filter(Boolean).join(" ");

  const circleBase = "relative flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium overflow-hidden";
  const circleStyle = isSelected
    ? `${circleBase} text-white`
    : isToday
    ? `${circleBase} ring-2 ring-[var(--theme-primary,#6366f1)] text-[var(--theme-primary,#6366f1)] font-bold`
    : weekend && isCurrentMonth
    ? `${circleBase} text-rose-500`
    : isCurrentMonth
    ? `${circleBase} text-gray-800`
    : `${circleBase} text-gray-400`;

  return (
    <motion.div
      role="button"
      aria-label={`${format(date, "EEEE, d MMMM yyyy")}${holiday ? ` — ${holiday}` : ""}${isStart ? " (Start)" : ""}${isEnd ? " (End)" : ""}`}
      className={containerClasses}
      onClick={handleClick}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: isCurrentMonth ? 1 : 0.25, y: 0 }}
      transition={{ duration: 0.3, delay: animDelay, ease: "easeOut" }}
      whileTap={{ scale: 0.82 }}
    >
      <motion.div
        className={circleStyle}
        animate={{
          scale: isSelected ? 1.12 : 1,
          backgroundColor: isSelected ? "var(--theme-primary, #6366f1)" : "transparent",
        }}
        transition={{ type: "spring", stiffness: 380, damping: 22 }}
        whileHover={!isSelected ? { scale: 1.15, backgroundColor: isToday ? "transparent" : (weekend ? "rgb(255 228 230)" : "rgb(243 244 246)") } : {}}
      >
        {dayNum}

        {/* Ripple on click */}
        <AnimatePresence>
          {ripple && (
            <motion.span
              className="absolute inset-0 rounded-full"
              initial={{ scale: 0, opacity: 0.5 }}
              animate={{ scale: 2.5, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              style={{ background: isSelected ? "rgba(255,255,255,0.4)" : "var(--theme-primary-light, #e0e7ff)" }}
            />
          )}
        </AnimatePresence>

        {/* Holiday dot */}
        {holiday && isCurrentMonth && (
          <motion.span
            className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-amber-400"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: animDelay + 0.1 }}
          />
        )}
      </motion.div>

      {/* Holiday tooltip */}
      {holiday && isCurrentMonth && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-150">
          <div className="bg-gray-900 text-white text-[10px] font-medium px-2 py-1 rounded-md whitespace-nowrap shadow-lg max-w-[120px] text-center leading-tight">
            {holiday}
          </div>
          <div className="w-0 h-0 border-l-[5px] border-r-[5px] border-t-[5px] border-l-transparent border-r-transparent border-t-gray-900 mx-auto" />
        </div>
      )}
    </motion.div>
  );
});

export default DayCell;
