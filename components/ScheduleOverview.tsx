'use client';

import { format, isToday, isTomorrow } from "date-fns";
import type { Task } from "@/lib/types";
import { buildDueDateTime } from "@/lib/utils";

interface ScheduleOverviewProps {
  tasks: Task[];
}

export function ScheduleOverview({ tasks }: ScheduleOverviewProps) {
  const sorted = tasks
    .filter((task) => task.dueDate)
    .sort((a, b) => {
      const timeA = buildDueDateTime(a)?.getTime() ?? Number.MAX_SAFE_INTEGER;
      const timeB = buildDueDateTime(b)?.getTime() ?? Number.MAX_SAFE_INTEGER;
      return timeA - timeB;
    })
    .slice(0, 6);

  return (
    <section
      className="surface shadow-sm"
      style={{
        padding: "1.75rem",
        borderRadius: "20px",
        display: "grid",
        gap: "1.25rem"
      }}
    >
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h2 style={{ margin: 0 }}>Upcoming agenda</h2>
          <p style={{ margin: "0.3rem 0 0", color: "var(--muted)" }}>
            Your assistant keeps an eye on deadlines and pings you ahead of time.
          </p>
        </div>
        <div style={{ color: "var(--primary)", fontWeight: 600 }}>{sorted.length} scheduled</div>
      </header>

      <div style={{ display: "grid", gap: "0.75rem" }}>
        {sorted.length === 0 ? (
          <div
            style={{
              padding: "1.25rem",
              borderRadius: "14px",
              background: "rgba(37, 99, 235, 0.08)",
              textAlign: "center",
              color: "var(--primary)",
              fontWeight: 600
            }}
          >
            No upcoming events yet. Add a task or email to draft your day.
          </div>
        ) : (
          sorted.map((task) => {
            const date = buildDueDateTime(task);
            const descriptor = date
              ? isToday(date)
                ? "Today"
                : isTomorrow(date)
                ? "Tomorrow"
                : format(date, "EEE, MMM d")
              : "Anytime";

            return (
              <article
                key={task.id}
                style={{
                  border: "1px solid rgba(148, 163, 184, 0.3)",
                  padding: "0.85rem 1.1rem",
                  borderRadius: "14px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center"
                }}
              >
                <div>
                  <div style={{ fontWeight: 700 }}>{task.title}</div>
                  <div style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
                    {task.type === "email" ? "Email follow-up" : "Task"}
                    {task.recipient ? ` · ${task.recipient}` : ""}
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontWeight: 700 }}>{descriptor}</div>
                  {date && (
                    <div style={{ color: "var(--muted)", fontSize: "0.9rem" }}>{format(date, "h:mm a")}</div>
                  )}
                </div>
              </article>
            );
          })
        )}
      </div>
    </section>
  );
}
