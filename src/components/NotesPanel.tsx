"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";
import { useNotes } from "@/hooks/useNotes";
import { StickyNote, CalendarRange, Calendar, Trash2, PenLine } from "lucide-react";

// ─── NoteArea must live OUTSIDE NotesPanel to avoid remount-on-every-keypress ───
interface NoteAreaProps {
  value: string;
  onChange: (v: string) => void;
  onDelete: () => void;
  label: string;
  sublabel?: string;
  placeholder: string;
  accentColor?: string;
}

function NoteArea({ value, onChange, onDelete, label, sublabel, placeholder, accentColor = "#6366f1" }: NoteAreaProps) {
  return (
    <div className="flex flex-col flex-1 gap-0 overflow-hidden rounded-2xl shadow-md"
      style={{ background: "#ffffff", border: "1px solid #e5e7eb" }}>
      
      {/* Notepad header bar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-100"
        style={{ background: `linear-gradient(90deg, ${accentColor}18 0%, transparent 100%)` }}>
        <div className="flex items-center gap-2">
          <PenLine size={13} style={{ color: accentColor }} />
          <div>
            <p className="text-[11px] font-bold leading-tight" style={{ color: accentColor }}>{label}</p>
            {sublabel && <p className="text-[9px] text-amber-500/70 leading-tight">{sublabel}</p>}
          </div>
        </div>
        {value && (
          <button
            onClick={onDelete}
            className="p-1 rounded-lg hover:bg-red-50 text-amber-300 hover:text-red-400 transition-colors"
            aria-label="Delete note"
          >
            <Trash2 size={12} />
          </button>
        )}
      </div>

      {/* Lined notepad body */}
      <div className="relative flex-1">
        {/* Vertical red margin line */}
        <div className="absolute left-8 top-0 bottom-0 w-px bg-rose-200/60 pointer-events-none" />
        {/* Horizontal ruled lines */}
        <div className="absolute inset-0 pointer-events-none" style={{
          backgroundImage: "repeating-linear-gradient(transparent, transparent 27px, #f3f4f6 27px, #f3f4f6 28px)",
          backgroundPositionY: "14px"
        }} />

        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          maxLength={500}
          className="relative w-full h-full min-h-[150px] resize-none bg-transparent text-sm text-gray-700 placeholder-amber-300/70 focus:outline-none leading-[28px] pt-[14px] pb-3 pr-3"
          style={{ paddingLeft: "40px", fontFamily: "'Georgia', 'Times New Roman', serif", zIndex: 1 }}
        />
      </div>

      {/* Footer */}
      <div className="flex items-center justify-end px-4 py-1.5 border-t border-gray-100">
        <span className="text-[9px] font-medium" style={{ color: accentColor + "80" }}>{value.length}/500</span>
      </div>
    </div>
  );
}

// ─── Main NotesPanel ───
interface NotesPanelProps {
  currentDate: Date;
  startDate: Date | null;
  endDate: Date | null;
  selectedDay: Date | null;
  onClearRange: () => void;
}

type Tab = "month" | "day" | "range";

export default function NotesPanel({
  currentDate,
  startDate,
  endDate,
  selectedDay,
  onClearRange,
}: NotesPanelProps) {
  const { getNote, saveNote, deleteNote } = useNotes();
  const [activeTab, setActiveTab] = useState<Tab>("month");
  const [monthText, setMonthText] = useState("");
  const [dayText, setDayText] = useState("");
  const [rangeText, setRangeText] = useState("");
  const [themeColor, setThemeColor] = useState("#6366f1");
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Grab live theme color from CSS variable
  useEffect(() => {
    const color = getComputedStyle(document.documentElement).getPropertyValue("--theme-primary").trim();
    if (color) setThemeColor(color);
  }, [currentDate]);

  // Storage keys
  const monthKey = format(currentDate, "yyyy-MM");
  const dayKey = selectedDay ? format(selectedDay, "yyyy-MM-dd") : null;
  const rangeKey =
    startDate && endDate
      ? `${format(startDate, "yyyy-MM-dd")}:${format(endDate, "yyyy-MM-dd")}`
      : null;

  // Load from localStorage when keys change
  useEffect(() => { setMonthText(getNote(monthKey)); }, [monthKey, getNote]);
  useEffect(() => { setDayText(dayKey ? getNote(dayKey) : ""); }, [dayKey, getNote]);
  useEffect(() => { setRangeText(rangeKey ? getNote(rangeKey) : ""); }, [rangeKey, getNote]);

  // Auto-switch tabs
  useEffect(() => { if (startDate && endDate) setActiveTab("range"); }, [startDate, endDate]);
  useEffect(() => { if (selectedDay && !endDate) setActiveTab("day"); }, [selectedDay, endDate]);

  // Debounced save
  const save = useCallback((key: string, text: string) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => saveNote(key, text), 400);
  }, [saveNote]);

  const tabBtn = (id: Tab, icon: React.ReactNode, label: string, disabled = false) => (
    <button
      key={id}
      onClick={() => !disabled && setActiveTab(id)}
      disabled={disabled}
      className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-[11px] font-bold tracking-wide transition-all duration-200 ${
        activeTab === id
          ? "text-white shadow-md"
          : "text-gray-400 hover:text-gray-600 bg-transparent"
      } disabled:opacity-30 disabled:cursor-not-allowed`}
      style={activeTab === id ? { background: themeColor } : {}}
    >
      {icon}
      {label}
    </button>
  );

  const EmptyState = ({ icon, text }: { icon: React.ReactNode; text: string }) => (
    <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 py-8 rounded-2xl border border-dashed border-amber-200 bg-amber-50/30">
      <div className="text-amber-200">{icon}</div>
      <p className="text-xs text-gray-400 max-w-[160px] leading-relaxed">{text}</p>
    </div>
  );

  const tabContentVariants = {
    initial: { opacity: 0, y: 10, scale: 0.98 as number },
    animate: { opacity: 1, y: 0, scale: 1 as number, transition: { duration: 0.28, ease: "easeOut" as const } },
    exit:    { opacity: 0, y: -8, scale: 0.98 as number, transition: { duration: 0.18, ease: "easeIn" as const } },
  };

  return (
    <div className="flex flex-col gap-3 h-full">
      {/* Pill tab bar */}
      <div className="flex rounded-2xl border border-gray-100 bg-gray-50 p-1 gap-1 shadow-inner">
        {tabBtn("month", <StickyNote size={12} />, "Month")}
        {tabBtn("day", <Calendar size={12} />, "Day", !selectedDay)}
        {tabBtn("range", <CalendarRange size={12} />, "Range", !startDate)}
      </div>

      {/* Animated tab content */}
      <AnimatePresence mode="wait">
        {activeTab === "month" && (
          <motion.div key="month" className="flex flex-col flex-1" variants={tabContentVariants} initial="initial" animate="animate" exit="exit">
            <NoteArea
              value={monthText}
              onChange={(v) => { setMonthText(v); save(monthKey, v); }}
              onDelete={() => { deleteNote(monthKey); setMonthText(""); }}
              label={format(currentDate, "MMMM yyyy")}
              sublabel="Monthly notes"
              placeholder={`Write your ${format(currentDate, "MMMM")} notes here…`}
              accentColor={themeColor}
            />
          </motion.div>
        )}

        {activeTab === "day" && (
          <motion.div key="day" className="flex flex-col flex-1" variants={tabContentVariants} initial="initial" animate="animate" exit="exit">
            {selectedDay ? (
              <NoteArea
                value={dayText}
                onChange={(v) => { setDayText(v); if (dayKey) save(dayKey, v); }}
                onDelete={() => { if (dayKey) deleteNote(dayKey); setDayText(""); }}
                label={format(selectedDay, "EEEE, d MMMM")}
                sublabel="Daily note"
                placeholder="What's on for this day…"
                accentColor={themeColor}
              />
            ) : (
              <EmptyState icon={<Calendar size={32} />} text="Click any date on the calendar to write a daily note." />
            )}
          </motion.div>
        )}

        {activeTab === "range" && (
          <motion.div key="range" className="flex flex-col flex-1 gap-2" variants={tabContentVariants} initial="initial" animate="animate" exit="exit">
            {startDate && endDate ? (
              <>
                <NoteArea
                  value={rangeText}
                  onChange={(v) => { setRangeText(v); if (rangeKey) save(rangeKey, v); }}
                  onDelete={() => { if (rangeKey) deleteNote(rangeKey); setRangeText(""); }}
                  label={`${format(startDate, "d MMM")} → ${format(endDate, "d MMM")}`}
                  sublabel="Date range note"
                  placeholder="Notes for this time period…"
                  accentColor={themeColor}
                />
                <button
                  onClick={onClearRange}
                  className="text-[10px] text-gray-400 hover:text-red-400 underline self-end transition-colors"
                >
                  Clear selection
                </button>
              </>
            ) : (
              <EmptyState icon={<CalendarRange size={32} />} text="Select a start and end date to write a range note." />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
