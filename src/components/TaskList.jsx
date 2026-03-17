import TaskItem from "./TaskItem";

export default function TaskList({ tasks, filter, onDelete, onToggle, onEdit }) {
  const filteredTasks = tasks.filter((t) => {
    if (filter === "Active") return !t.done;
    if (filter === "Completed") return t.done;
    return true;
  });

  if (filteredTasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">◻</div>
        {filter === "All" ? "No tasks yet. Add one above."
          : filter === "Active" ? "No active tasks."
          : "No completed tasks yet."}
      </div>
    );
  }

  return (
    <div className="task-list" role="list">
      {filteredTasks.map((task) => (
        <TaskItem key={task.id} task={task} onDelete={onDelete} onToggle={onToggle} onEdit={onEdit} />
      ))}
    </div>
  );
}