"use client";

import { AnimatePresence, motion } from "framer-motion";
import { format } from "date-fns";
import DayCell from "./DayCell";
import type { DayObject } from "@/lib/dateUtils";

const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

interface CalendarGridProps {
  grid: DayObject[];
  currentDate: Date;
  direction: 1 | -1;
  startDate: Date | null;
  endDate: Date | null;
  isStart: (d: Date) => boolean;
  isEnd: (d: Date) => boolean;
  isInRange: (d: Date) => boolean;
  onDayClick: (d: Date) => void;
}

const flipVariants = {
  enter: (dir: number) => ({
    rotateX: dir > 0 ? -28 : 28,
    opacity: 0,
    transformOrigin: dir > 0 ? "top center" : "bottom center",
    scale: 0.96,
  }),
  center: {
    rotateX: 0,
    opacity: 1,
    transformOrigin: "center",
    scale: 1,
  },
  exit: (dir: number) => ({
    rotateX: dir > 0 ? 28 : -28,
    opacity: 0,
    transformOrigin: dir > 0 ? "bottom center" : "top center",
    scale: 0.96,
  }),
};

const headerVariants = {
  hidden: {},
  visible: {},
};

const headerTransition = {
  staggerChildren: 0.04,
};

const headerItemVariants = {
  hidden: { opacity: 0, y: -8 },
  visible: { opacity: 1, y: 0 },
};

export default function CalendarGrid({
  grid,
  currentDate,
  direction,
  isStart,
  isEnd,
  isInRange,
  onDayClick,
}: CalendarGridProps) {
  return (
    <div className="flex flex-col gap-1" style={{ perspective: "900px" }}>
      {/* Day header row with stagger entrance */}
      <motion.div
        className="grid grid-cols-7 text-center"
        variants={headerVariants}
        initial="hidden"
        animate="visible"
        transition={headerTransition}
        key="day-headers"
      >
        {DAY_LABELS.map((label, i) => (
          <motion.div
            key={label}
            variants={headerItemVariants}
            className={`text-[10px] font-bold uppercase tracking-wider py-1.5 ${
              i >= 5 ? "text-rose-400" : "text-gray-400"
            }`}
          >
            {label}
          </motion.div>
        ))}
      </motion.div>

      {/* Animated grid of days — flip page effect */}
      <div className="relative">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={format(currentDate, "yyyy-MM")}
            custom={direction}
            variants={flipVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-7"
          >
            {grid.map((day, idx) => (
              <DayCell
                key={idx}
                date={day.date}
                isCurrentMonth={day.isCurrentMonth}
                isToday={day.isToday}
                isStart={isStart(day.date)}
                isEnd={isEnd(day.date)}
                isInRange={isInRange(day.date)}
                onClick={onDayClick}
                animDelay={idx * 0.013}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
