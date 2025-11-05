'use client';

import { useMemo, useState } from "react";
import type { Task, TaskStatus } from "@/lib/types";
import { humanizeDueDate } from "@/lib/utils";
import clsx from "clsx";

interface TaskBoardProps {
  tasks: Task[];
  onUpdateTask: (taskId: string, patch: Partial<Task>) => void;
  onDeleteTask: (taskId: string) => void;
}

const statuses: TaskStatus[] = ["pending", "in-progress", "completed"];
const statusLabels: Record<TaskStatus, string> = {
  pending: "Queued",
  "in-progress": "In motion",
  completed: "Wrapped"
};

export function TaskBoard({ tasks, onUpdateTask, onDeleteTask }: TaskBoardProps) {
  const [filter, setFilter] = useState<TaskStatus | "all">("all");

  const filtered = useMemo(() => {
    return filter === "all" ? tasks : tasks.filter((task) => task.status === filter);
  }, [tasks, filter]);

  const counts = useMemo(() => {
    return statuses.reduce(
      (map, status) => ({
        ...map,
        [status]: tasks.filter((task) => task.status === status).length
      }),
      { pending: 0, "in-progress": 0, completed: 0 } as Record<TaskStatus, number>
    );
  }, [tasks]);

  return (
    <section
      className="surface shadow-sm"
      style={{
        padding: "1.75rem",
        borderRadius: "20px",
        display: "grid",
        gap: "1.5rem"
      }}
    >
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h2 style={{ margin: 0 }}>Command center</h2>
          <p style={{ margin: "0.25rem 0 0", color: "var(--muted)" }}>
            Track progress, switch status, or close items as you move through the day.
          </p>
        </div>

        <div style={{ display: "flex", gap: "0.5rem" }}>
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={clsx("chip", filter === "all" && "is-active")}
            style={filter === "all" ? activeFilterStyle : inactiveFilterStyle}
          >
            All ({tasks.length})
          </button>
          {statuses.map((status) => (
            <button
              type="button"
              key={status}
              onClick={() => setFilter(status)}
              className={clsx("chip", filter === status && "is-active")}
              style={filter === status ? activeFilterStyle : inactiveFilterStyle}
            >
              {statusLabels[status]} ({counts[status]})
            </button>
          ))}
        </div>
      </header>

      <div className="grid two">
        {filtered.length === 0 ? (
          <div
            style={{
              padding: "1.5rem",
              borderRadius: "16px",
              border: "1px dashed rgba(148, 163, 184, 0.5)",
              textAlign: "center",
              fontWeight: 600,
              color: "var(--muted)"
            }}
          >
            No items in this lane. Add something new or change your filters.
          </div>
        ) : (
          filtered.map((task) => (
            <TaskCard key={task.id} task={task} onUpdate={onUpdateTask} onDelete={onDeleteTask} />
          ))
        )}
      </div>
    </section>
  );
}

const inactiveFilterStyle: React.CSSProperties = {
  padding: "0.5rem 1rem",
  borderRadius: "999px",
  border: "1px solid var(--border)",
  background: "transparent",
  cursor: "pointer",
  fontWeight: 600
};

const activeFilterStyle: React.CSSProperties = {
  ...inactiveFilterStyle,
  border: "1px solid var(--primary)",
  background: "rgba(37, 99, 235, 0.1)",
  color: "var(--primary)"
};

function TaskCard({
  task,
  onUpdate,
  onDelete
}: {
  task: Task;
  onUpdate: (id: string, patch: Partial<Task>) => void;
  onDelete: (id: string) => void;
}) {
  const toggleCompletion = () => {
    onUpdate(task.id, { status: task.status === "completed" ? "pending" : "completed" });
  };

  return (
    <article
      style={{
        border: "1px solid rgba(148, 163, 184, 0.35)",
        borderRadius: "16px",
        padding: "1.25rem",
        display: "grid",
        gap: "0.9rem"
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem" }}>
        <div>
          <h3 style={{ margin: 0, fontSize: "1.1rem" }}>{task.title}</h3>
          <div style={{ display: "flex", gap: "0.75rem", alignItems: "center", marginTop: "0.25rem" }}>
            <span
              style={{
                padding: "0.25rem 0.6rem",
                borderRadius: "999px",
                fontSize: "0.75rem",
                fontWeight: 700,
                background: task.type === "email" ? "rgba(37, 99, 235, 0.12)" : "rgba(22, 163, 74, 0.12)",
                color: task.type === "email" ? "var(--primary)" : "var(--success)"
              }}
            >
              {task.type === "email" ? "Email" : "Task"}
            </span>
            <span style={{ color: "var(--muted)", fontSize: "0.9rem" }}>{humanizeDueDate(task)}</span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onDelete(task.id)}
          style={{
            border: "none",
            background: "transparent",
            color: "var(--muted)",
            cursor: "pointer",
            fontWeight: 600
          }}
        >
          Remove
        </button>
      </div>

      {task.description && (
        <p style={{ margin: 0, color: "var(--muted)" }}>
          {task.description.length > 220 ? `${task.description.slice(0, 220)}…` : task.description}
        </p>
      )}

      {task.recipient && (
        <div
          style={{
            borderRadius: "12px",
            background: "rgba(37, 99, 235, 0.08)",
            padding: "0.65rem 0.85rem",
            fontSize: "0.9rem",
            color: "var(--primary)"
          }}
        >
          ✉ Follow-up with <strong>{task.recipient}</strong>
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
          <select
            value={task.status}
            onChange={(event) => onUpdate(task.id, { status: event.target.value as TaskStatus })}
            style={{
              borderRadius: "10px",
              border: "1px solid var(--border)",
              padding: "0.5rem 0.75rem",
              fontWeight: 600,
              background: "rgba(148, 163, 184, 0.1)"
            }}
          >
            {statuses.map((status) => (
              <option key={status} value={status}>
                {statusLabels[status]}
              </option>
            ))}
          </select>
          <PriorityBadge priority={task.priority} />
        </div>

        <button
          type="button"
          onClick={toggleCompletion}
          style={{
            border: "none",
            borderRadius: "999px",
            padding: "0.55rem 1.2rem",
            cursor: "pointer",
            fontWeight: 700,
            background: task.status === "completed" ? "rgba(22, 163, 74, 0.12)" : "rgba(37, 99, 235, 0.12)",
            color: task.status === "completed" ? "var(--success)" : "var(--primary)"
          }}
        >
          {task.status === "completed" ? "Reopen" : "Mark done"}
        </button>
      </div>
    </article>
  );
}

function PriorityBadge({ priority }: { priority: Task["priority"] }) {
  const palette: Record<Task["priority"], string> = {
    high: "var(--danger)",
    medium: "var(--warning)",
    low: "var(--success)"
  };

  const label: Record<Task["priority"], string> = {
    high: "High priority",
    medium: "Important",
    low: "Nice to do"
  };

  return (
    <span
      style={{
        borderRadius: "10px",
        padding: "0.35rem 0.75rem",
        background: "rgba(15, 23, 42, 0.07)",
        fontWeight: 600,
        color: palette[priority],
        fontSize: "0.85rem"
      }}
    >
      {label[priority]}
    </span>
  );
}
