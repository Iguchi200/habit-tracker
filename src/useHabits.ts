import { useCallback, useEffect, useState } from "react";
import { createHabit, loadHabits, saveHabits, toggleCheckIn, type Habit } from "./habits";

export function useHabits() {
  const [habits, setHabits] = useState<Habit[]>(loadHabits);

  useEffect(() => {
    saveHabits(habits);
  }, [habits]);

  const addHabit = useCallback((name: string) => {
    setHabits((prev) => [...prev, createHabit(name)]);
  }, []);

  const toggleToday = useCallback((id: string, today: string) => {
    setHabits((prev) =>
      prev.map((h) =>
        h.id === id ? { ...h, checkIns: toggleCheckIn(h.checkIns, today) } : h,
      ),
    );
  }, []);

  return { habits, addHabit, toggleToday };
}
