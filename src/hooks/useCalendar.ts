import { useState } from "react";
import { addMonths, subMonths } from "date-fns";
import { buildMonthGrid, DayObject } from "@/lib/dateUtils";

export type CalendarState = {
  currentDate: Date; // represents the displayed month
  grid: DayObject[];
  goNext: () => void;
  goPrev: () => void;
  goToToday: () => void;
  goToMonth: (date: Date) => void;
  direction: 1 | -1; // for animation direction
};

/**
 * Manages current month display and grid construction.
 */
export function useCalendar(): CalendarState {
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const [direction, setDirection] = useState<1 | -1>(1);

  const grid = buildMonthGrid(currentDate.getFullYear(), currentDate.getMonth());

  const goNext = () => {
    setDirection(1);
    setCurrentDate((d) => addMonths(d, 1));
  };

  const goPrev = () => {
    setDirection(-1);
    setCurrentDate((d) => subMonths(d, 1));
  };

  const goToToday = () => {
    const now = new Date();
    const diff = now.getMonth() - currentDate.getMonth() + (now.getFullYear() - currentDate.getFullYear()) * 12;
    setDirection(diff >= 0 ? 1 : -1);
    setCurrentDate(new Date());
  };

  const goToMonth = (date: Date) => {
    const diff =
      date.getMonth() -
      currentDate.getMonth() +
      (date.getFullYear() - currentDate.getFullYear()) * 12;
    setDirection(diff >= 0 ? 1 : -1);
    setCurrentDate(new Date(date.getFullYear(), date.getMonth(), 1));
  };

  return { currentDate, grid, goNext, goPrev, goToToday, goToMonth, direction };
}
