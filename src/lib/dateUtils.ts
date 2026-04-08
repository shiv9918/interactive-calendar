import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  getDay,
  isToday,
  isSameDay,
  isWithinInterval,
  format,
  addDays,
  subDays,
} from "date-fns";

export type DayObject = {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  dayOfWeek: number; // 0=Sun...6=Sat
};

/**
 * Build a 6-row × 7-col grid of day objects for a given month.
 * Week starts on Monday (ISO).
 */
export function buildMonthGrid(year: number, month: number): DayObject[] {
  const firstDay = startOfMonth(new Date(year, month, 1));
  const lastDay = endOfMonth(firstDay);

  // How many leading days from prev month (week starts Mon = 1)
  // getDay returns 0=Sun…6=Sat; we want Mon=0…Sun=6
  const startDow = (getDay(firstDay) + 6) % 7; // convert to Mon-based

  const daysInMonth = eachDayOfInterval({ start: firstDay, end: lastDay });

  const leadingDays: DayObject[] = Array.from({ length: startDow }, (_, i) => {
    const d = subDays(firstDay, startDow - i);
    return { date: d, isCurrentMonth: false, isToday: isToday(d), dayOfWeek: getDay(d) };
  });

  const currentDays: DayObject[] = daysInMonth.map((d) => ({
    date: d,
    isCurrentMonth: true,
    isToday: isToday(d),
    dayOfWeek: getDay(d),
  }));

  const totalSoFar = leadingDays.length + currentDays.length;
  const trailingCount = 42 - totalSoFar; // always 6 rows × 7 cols = 42

  const trailingDays: DayObject[] = Array.from({ length: trailingCount }, (_, i) => {
    const d = addDays(lastDay, i + 1);
    return { date: d, isCurrentMonth: false, isToday: isToday(d), dayOfWeek: getDay(d) };
  });

  return [...leadingDays, ...currentDays, ...trailingDays];
}

/** Formats a date as "YYYY-MM-DD" */
export function toKey(date: Date): string {
  return format(date, "yyyy-MM-dd");
}

/** Returns true if date is a weekend (Sat or Sun) */
export function isWeekend(date: Date): boolean {
  const dow = getDay(date);
  return dow === 0 || dow === 6;
}

/** Returns true if date falls within [start, end] inclusive */
export function isInRange(date: Date, start: Date | null, end: Date | null): boolean {
  if (!start || !end) return false;
  return isWithinInterval(date, { start, end });
}

export { isSameDay, format };
