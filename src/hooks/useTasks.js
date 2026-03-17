import { useState, useEffect, useCallback } from "react";

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export function useTasks() {
  const [tasks, setTasks] = useState(() => {
    try {
      const stored = localStorage.getItem("editorial-tasks");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("editorial-tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = useCallback((text) => {
    if (!text.trim()) return;
    setTasks((prev) => [
      { id: generateId(), text: text.trim(), done: false, createdAt: Date.now() },
      ...prev,
    ]);
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toggleTask = useCallback((id) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }, []);

  const editTask = useCallback((id, text) => {
    if (!text.trim()) return;
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, text: text.trim() } : t)));
  }, []);

  const clearCompleted = useCallback(() => {
    setTasks((prev) => prev.filter((t) => !t.done));
  }, []);

  return { tasks, addTask, deleteTask, toggleTask, editTask, clearCompleted };
}