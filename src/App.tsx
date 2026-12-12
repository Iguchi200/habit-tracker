import AddHabitForm from "./components/AddHabitForm";
import HabitList from "./components/HabitList";
import { toDateKey } from "./habits";
import { useHabits } from "./useHabits";
import "./App.css";

export default function App() {
  const { habits, addHabit, toggleToday } = useHabits();
  const today = toDateKey();

  return (
    <main className="app">
      <h1>Habit Tracker</h1>
      <AddHabitForm onAdd={addHabit} />
      <HabitList
        habits={habits}
        today={today}
        onToggle={(id) => toggleToday(id, today)}
      />
    </main>
  );
}
