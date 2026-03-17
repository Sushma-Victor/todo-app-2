import { useState, useEffect, useRef } from "react";

export default function TaskItem({ task, onDelete, onToggle, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.text);
  const inputRef = useRef(null);
  const itemRef = useRef(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  const commitEdit = () => {
    if (draft.trim()) {
      onEdit(task.id, draft);
      setEditing(false);
    } else {
      setDraft(task.text);
      setEditing(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") commitEdit();
    if (e.key === "Escape") { setDraft(task.text); setEditing(false); }
  };

  return (
    <div ref={itemRef} className={`task-item ${task.done ? "task-done" : ""} ${editing ? "task-editing" : ""}`}>
      <button className="task-check" onClick={() => onToggle(task.id)} aria-label={task.done ? "Mark incomplete" : "Mark complete"}>
        {task.done && (
          <svg viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414L8.414 15l-4.121-4.121a1 1 0 011.414-1.414L8.414 12.172l6.879-6.879a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        )}
      </button>

      {editing ? (
        <input ref={inputRef} className="task-edit-input" value={draft}
          onChange={(e) => setDraft(e.target.value)} onBlur={commitEdit} onKeyDown={handleKeyDown} />
      ) : (
        <span className="task-text" onDoubleClick={() => !task.done && setEditing(true)}>
          {task.text}
        </span>
      )}

      <div className="task-actions">
        {!task.done && !editing && (
          <button className="btn-icon btn-edit" onClick={() => setEditing(true)} aria-label="Edit task">
            <svg viewBox="0 0 20 20" fill="currentColor">
              <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
            </svg>
          </button>
        )}
        <button className="btn-icon btn-delete" onClick={() => onDelete(task.id)} aria-label="Delete task">
          <svg viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
    </div>
  );
}