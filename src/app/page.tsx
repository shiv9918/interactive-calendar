"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCalendar } from "@/hooks/useCalendar";
import { useDateRange } from "@/hooks/useDateRange";
import Header from "@/components/Header";
import ImageSection from "@/components/ImageSection";
import CalendarGrid from "@/components/CalendarGrid";
import NotesPanel from "@/components/NotesPanel";

function lightenRgb(rgb: string, amount = 0.85): string {
  const match = rgb.match(/\d+/g);
  if (!match) return "#e0e7ff";
  const [r, g, b] = match.map(Number);
  const mix = (c: number) => Math.round(c + (255 - c) * amount);
  return `rgb(${mix(r)},${mix(g)},${mix(b)})`;
}

/** Decorative hanging pins */
function HangingPin({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div
      className="flex flex-col items-center gap-0"
      style={{ animationDelay: `${delay}s` }}
      animate={{ rotate: [-3, 3, -3] }}
      transition={{ duration: 4 + delay, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="w-2 h-2 rounded-full bg-gray-500 shadow" />
      <div className="w-px h-3 bg-gray-400" />
      <motion.div
        className="w-5 h-5 rounded-full border-[3px] border-gray-400 bg-gradient-to-br from-gray-200 to-gray-400 shadow-inner"
        whileHover={{ scale: 1.2, borderColor: "var(--theme-primary, #6366f1)" }}
        transition={{ type: "spring", stiffness: 400 }}
      />
    </motion.div>
  );
}

export default function WallCalendarPage() {
  const [themeColor, setThemeColor] = useState<string>("#6366f1");
  const [selectedDay, setSelectedDay] = useState<Date | null>(null);

  const { currentDate, grid, goNext, goPrev, goToToday, goToMonth, direction } = useCalendar();
  const { startDate, endDate, selectDate, clearSelection, isStart, isEnd, isInRange } = useDateRange();

  const handleDayClick = useCallback((date: Date) => {
    setSelectedDay(date);
    selectDate(date);
  }, [selectDate]);

  const handleThemeColor = useCallback((rgb: string) => {
    setThemeColor(rgb);
    if (typeof document !== "undefined") {
      document.documentElement.style.setProperty("--theme-primary", rgb);
      document.documentElement.style.setProperty("--theme-primary-light", lightenRgb(rgb, 0.85));
    }
  }, []);

  const month = currentDate.getMonth();

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4 sm:p-6 lg:p-10 anim-gradient-shift"
      style={{ background: "linear-gradient(135deg, #f8faff 0%, #eef2ff 40%, #ede9fe 70%, #fdf2f8 100%)" }}
    >
      {/* Card entrance */}
      <motion.div
        className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden"
        style={{ boxShadow: "0 30px 70px -15px rgba(0,0,0,0.2), 0 0 0 1px rgba(255,255,255,0.9) inset" }}
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Hanging pins strip */}
        <motion.div
          className="flex justify-center py-3 bg-gray-50/80 border-b border-gray-100 backdrop-blur-sm"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          <div className="flex gap-16">
            <HangingPin delay={0} />
            <HangingPin delay={1.5} />
          </div>
        </motion.div>

        {/* Full-width image */}
        <motion.div
          className="w-full"
          initial={{ opacity: 0, scaleX: 0.98 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 0.15, duration: 0.5, ease: "easeOut" }}
        >
          <ImageSection month={month} onThemeColor={handleThemeColor} />
        </motion.div>

        {/* Body: side-by-side on desktop */}
        <div className="flex flex-col lg:flex-row">

          {/* LEFT: Notes */}
          <motion.div
            className="flex flex-col gap-4 p-5 lg:w-72 xl:w-80 lg:border-r border-gray-100 shrink-0"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex-1 min-h-[240px]">
              <NotesPanel
                currentDate={currentDate}
                startDate={startDate}
                endDate={endDate}
                selectedDay={selectedDay}
                onClearRange={() => { clearSelection(); setSelectedDay(null); }}
              />
            </div>
          </motion.div>

          {/* RIGHT: Calendar */}
          <motion.div
            className="flex flex-col flex-1 p-5 pt-4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <Header
              currentDate={currentDate}
              onPrev={goPrev}
              onNext={goNext}
              onToday={goToToday}
              onJumpTo={goToMonth}
              direction={direction}
            />

            {/* Selection status bar */}
            <div className="h-7 flex items-center px-1 mb-1">
              <AnimatePresence mode="wait">
                {startDate && !endDate && (
                  <motion.p
                    key="picking"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 8 }}
                    className="text-xs text-gray-400 animate-pulse"
                  >
                    📅 Click an end date to complete the range…
                  </motion.p>
                )}
                {startDate && endDate && (
                  <motion.div
                    key="range"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 8 }}
                    className="flex items-center gap-2"
                  >
                    <motion.span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ background: themeColor }}
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    />
                    <p className="text-xs text-gray-500 font-medium">
                      {startDate.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                      {" → "}
                      {endDate.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                    </p>
                    <button
                      onClick={() => { clearSelection(); setSelectedDay(null); }}
                      className="text-[10px] text-gray-400 hover:text-red-400 underline ml-1 transition-colors"
                    >
                      clear
                    </button>
                  </motion.div>
                )}
                {selectedDay && !startDate && (
                  <motion.p
                    key="day"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 8 }}
                    className="text-xs text-gray-400"
                  >
                    📝 {selectedDay.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })} — note open in panel
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <CalendarGrid
              grid={grid}
              currentDate={currentDate}
              direction={direction}
              startDate={startDate}
              endDate={endDate}
              isStart={isStart}
              isEnd={isEnd}
              isInRange={isInRange}
              onDayClick={handleDayClick}
            />

            {/* Legend */}
            <motion.div
              className="mt-3 pt-3 border-t border-gray-100 flex flex-wrap gap-x-4 gap-y-1.5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              {[
                { color: themeColor, label: "Selected" },
                { color: themeColor + "33", label: "Range", border: true },
                { color: "#f43f5e", label: "Weekend", text: true },
                { color: "#f59e0b", label: "Holiday" },
                { color: "transparent", label: "Today", ring: themeColor },
              ].map(({ color, label, text, border, ring }, i) => (
                <motion.div
                  key={label}
                  className="flex items-center gap-1.5 text-[10px] text-gray-400"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.62 + i * 0.05 }}
                >
                  <span
                    className="w-3 h-3 rounded-full shrink-0 flex items-center justify-center text-[8px]"
                    style={{
                      background: text ? "transparent" : color,
                      border: border ? `2px solid ${themeColor}` : ring ? `2px solid ${ring}` : "none",
                      color: text ? "#f43f5e" : "inherit",
                    }}
                  >
                    {text ? "S" : ""}
                  </span>
                  {label}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom accent bar — animated gradient */}
        <motion.div
          className="h-1.5 anim-gradient-shift"
          style={{ background: `linear-gradient(90deg, ${themeColor}, #a855f7, ${themeColor})` }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.5, duration: 0.6, ease: "easeOut" }}
        />
      </motion.div>
    </main>
  );
}
