import { useCallback } from "react";

/**
 * Simple localStorage-backed notes store.
 * Keys: "note-{YYYY-MM}" for month notes, or "note-{start}:{end}" for range notes.
 */
export function useNotes() {
  const getNote = useCallback((key: string): string => {
    if (typeof window === "undefined") return "";
    return localStorage.getItem(`wall-calendar-note-${key}`) ?? "";
  }, []);

  const saveNote = useCallback((key: string, text: string) => {
    if (typeof window === "undefined") return;
    localStorage.setItem(`wall-calendar-note-${key}`, text);
  }, []);

  const deleteNote = useCallback((key: string) => {
    if (typeof window === "undefined") return;
    localStorage.removeItem(`wall-calendar-note-${key}`);
  }, []);

  return { getNote, saveNote, deleteNote };
}
