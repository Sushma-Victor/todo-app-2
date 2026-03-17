import { useRef } from "react";

export default function TaskInput({ value, onChange, onAdd }) {
  const inputRef = useRef(null);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      onAdd();
      inputRef.current?.focus();
    }
  };

  return (
    <div className="input-row">
      <input
        ref={inputRef}
        className="task-input"
        placeholder="Add a new task..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        aria-label="New task input"
      />
      <button className="add-btn" onClick={onAdd}>+ Add</button>
    </div>
  );
}