import { isSameDay } from "@/lib/dateUtils";
import { useState as useReactState } from "react";

export type DateRangeState = {
  startDate: Date | null;
  endDate: Date | null;
  selectDate: (date: Date) => void;
  clearSelection: () => void;
  isStart: (date: Date) => boolean;
  isEnd: (date: Date) => boolean;
  isInRange: (date: Date) => boolean;
};

/**
 * Two-click date range selection.
 * First click = startDate, second click (if >= start) = endDate.
 * Third click resets.
 */
export function useDateRange(): DateRangeState {
  const [startDate, setStartDate] = useReactState<Date | null>(null);
  const [endDate, setEndDate] = useReactState<Date | null>(null);

  const selectDate = (date: Date) => {
    if (!startDate || (startDate && endDate)) {
      // Reset and set new start
      setStartDate(date);
      setEndDate(null);
    } else {
      // startDate set, no endDate yet
      if (date < startDate) {
        // If clicked before start, swap
        setEndDate(startDate);
        setStartDate(date);
      } else if (isSameDay(date, startDate)) {
        // Clicking same day clears selection
        setStartDate(null);
        setEndDate(null);
      } else {
        setEndDate(date);
      }
    }
  };

  const clearSelection = () => {
    setStartDate(null);
    setEndDate(null);
  };

  const isStart = (date: Date) => !!startDate && isSameDay(date, startDate);
  const isEnd = (date: Date) => !!endDate && isSameDay(date, endDate);

  const isInRange = (date: Date) => {
    if (!startDate || !endDate) return false;
    return date > startDate && date < endDate;
  };

  return { startDate, endDate, selectDate, clearSelection, isStart, isEnd, isInRange };
}
