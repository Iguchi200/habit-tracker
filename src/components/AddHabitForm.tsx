import { useState, type FormEvent } from "react";

type Props = {
  onAdd: (name: string) => void;
};

export default function AddHabitForm({ onAdd }: Props) {
  const [name, setName] = useState("");
  const trimmed = name.trim();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!trimmed) return;
    onAdd(trimmed);
    setName("");
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <label htmlFor="habit-name" className="visually-hidden">
        習慣名
      </label>
      <input
        id="habit-name"
        type="text"
        placeholder="新しい習慣（例：読書 30分）"
        value={name}
        maxLength={60}
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit" disabled={!trimmed}>
        習慣を追加
      </button>
    </form>
  );
}
