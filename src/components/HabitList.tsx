import { computeStreak, type Habit } from "../habits";

type Props = {
  habits: Habit[];
  today: string;
  onToggle: (id: string) => void;
};

export default function HabitList({ habits, today, onToggle }: Props) {
  if (habits.length === 0) {
    return <p className="empty">まだ習慣がありません。上のフォームから追加してみましょう。</p>;
  }

  return (
    <ul className="habit-list">
      {habits.map((habit) => {
        const checkedToday = habit.checkIns.includes(today);
        const streak = computeStreak(habit.checkIns, today);
        return (
          <li key={habit.id} className="habit-row">
            <span className="habit-name">{habit.name}</span>
            <span className="habit-streak" aria-label={`連続 ${streak} 日`}>
              {streak} 日連続
            </span>
            <button
              type="button"
              className={checkedToday ? "check-button done" : "check-button"}
              aria-pressed={checkedToday}
              onClick={() => onToggle(habit.id)}
            >
              {checkedToday ? "✓ 今日はチェック済み" : "今日のチェック"}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
