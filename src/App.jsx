import { useState } from "react";
import { useTasks } from "./hooks/useTasks";
import Masthead from "./components/Masthead";
import TaskInput from "./components/TaskInput";
import FilterBar from "./components/FilterBar";
import TaskList from "./components/TaskList";
import "./styles/index.css";

export default function App() {
  const { tasks, addTask, deleteTask, toggleTask, editTask, clearCompleted } = useTasks();
  const [filter, setFilter] = useState("All");
  const [input, setInput] = useState("");

  const activeCount = tasks.filter((t) => !t.done).length;
  const completedCount = tasks.filter((t) => t.done).length;

  const handleAdd = () => {
    addTask(input);
    setInput("");
  };

  return (
    <div className="app">
      <Masthead totalCount={tasks.length} activeCount={activeCount} completedCount={completedCount} />
      <TaskInput value={input} onChange={setInput} onAdd={handleAdd} />
      <FilterBar filter={filter} onFilterChange={setFilter} />
      <TaskList tasks={tasks} filter={filter} onDelete={deleteTask} onToggle={toggleTask} onEdit={editTask} />
      {tasks.length > 0 && (
        <div className="footer">
          <span>{activeCount} item{activeCount !== 1 ? "s" : ""} left</span>
          <button className="clear-btn" onClick={clearCompleted} disabled={completedCount === 0}>
            Clear completed ({completedCount})
          </button>
        </div>
      )}
      <p className="hint">Double-click a task to edit · Press Enter to save</p>
    </div>
  );
}