"use client";

import { useEffect, useMemo, useState } from "react";

type Task = {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
};

type Filter = "all" | "active" | "completed";

const STORAGE_KEY = "todo_tasks_v1";

function loadTasks(): Task[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: Task[] = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveTasks(tasks: Task[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // ignore write failures
  }
}

export default function TodoApp() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  useEffect(() => {
    setTasks(loadTasks());
  }, []);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const filtered = useMemo(() => {
    if (filter === "active") return tasks.filter(t => !t.completed);
    if (filter === "completed") return tasks.filter(t => t.completed);
    return tasks;
  }, [tasks, filter]);

  const remainingCount = useMemo(
    () => tasks.filter(t => !t.completed).length,
    [tasks]
  );

  function addTask() {
    const text = input.trim();
    if (!text) return;
    const task: Task = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      text,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks(prev => [task, ...prev]);
    setInput("");
  }

  function toggleTask(id: string) {
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)));
  }

  function removeTask(id: string) {
    setTasks(prev => prev.filter(t => t.id !== id));
  }

  function clearCompleted() {
    setTasks(prev => prev.filter(t => !t.completed));
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") addTask();
  }

  return (
    <main className="panel">
      <h1 className="h1">???? ?? ?????? ?? ? ?????? ????</h1>
      <p className="sub">???? ??????? ???? ??. ????? ?????? ???? ?????? ?? (??????? ???).</p>

      <div className="row">
        <input
          className="input"
          placeholder="???? ????? ???? (e.g., ??? ??????)"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          aria-label="Add new task"
        />
        <button className="btn" onClick={addTask} disabled={!input.trim()}>
          ?????
        </button>
      </div>

      <div className="footer">
        <span>{remainingCount} ????</span>
        <div className="filters">
          <button className={`chip ${filter === "all" ? "active" : ""}`} onClick={() => setFilter("all")}>???</button>
          <button className={`chip ${filter === "active" ? "active" : ""}`} onClick={() => setFilter("active")}>??????</button>
          <button className={`chip ${filter === "completed" ? "active" : ""}`} onClick={() => setFilter("completed")}>?????</button>
        </div>
        <button className="chip" onClick={clearCompleted}>????? ????</button>
      </div>

      <div className="list">
        {filtered.length === 0 ? (
          <div className="empty">???? ??? ??? ???. ????? ????? ?????.</div>
        ) : (
          filtered.map((task) => (
            <div className="item" key={task.id}>
              <button
                className={`checkbox ${task.completed ? "checked" : ""}`}
                onClick={() => toggleTask(task.id)}
                aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"}
              >
                {task.completed ? "?" : ""}
              </button>
              <div className={`text ${task.completed ? "done" : ""}`}>{task.text}</div>
              <button className="icon-btn" onClick={() => removeTask(task.id)} aria-label="Delete task">?</button>
            </div>
          ))
        )}
      </div>
    </main>
  );
}
