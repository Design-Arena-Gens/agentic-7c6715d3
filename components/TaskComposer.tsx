'use client';

import { useMemo, useState } from "react";
import { formatISO } from "date-fns";
import { TaskPriority, TaskType } from "@/lib/types";
import clsx from "clsx";

const taskTemplates: Record<TaskType, { title: string; description: string }> = {
  task: {
    title: "",
    description: ""
  },
  email: {
    title: "",
    description: "Include email context, bullet actions, or attachments to pull."
  }
};

interface TaskComposerProps {
  onCreateTask: (payload: {
    title: string;
    description: string;
    type: TaskType;
    recipient?: string;
    dueDate?: string;
    dueTime?: string;
    priority: TaskPriority;
    reminders: number[];
  }) => void;
}

const defaultReminders = [15, 5];

export function TaskComposer({ onCreateTask }: TaskComposerProps) {
  const [type, setType] = useState<TaskType>("task");
  const [title, setTitle] = useState("");
  const [recipient, setRecipient] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState<string>(() => formatISO(new Date(), { representation: "date" }));
  const [dueTime, setDueTime] = useState("09:00");
  const [priority, setPriority] = useState<TaskPriority>("medium");
  const [reminders, setReminders] = useState<number[]>(defaultReminders);
  const [customReminder, setCustomReminder] = useState("");

  const isEmail = type === "email";
  const disabled = !title.trim() || (isEmail && !recipient.trim());

  const template = useMemo(() => taskTemplates[type], [type]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (disabled) return;

    onCreateTask({
      title: title.trim(),
      description: description.trim(),
      type,
      recipient: isEmail ? recipient.trim() : undefined,
      dueDate,
      dueTime,
      priority,
      reminders
    });

    setTitle("");
    setRecipient("");
    setDescription("");
    setDueTime("09:00");
    setPriority("medium");
    setReminders(defaultReminders);
    setCustomReminder("");
  };

  const toggleReminder = (value: number) => {
    setReminders((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value].sort((a, b) => a - b)
    );
  };

  const addCustomReminder = () => {
    const value = Number(customReminder);
    if (!value || reminders.includes(value)) {
      setCustomReminder("");
      return;
    }
    setReminders((prev) => [...prev, value].sort((a, b) => a - b));
    setCustomReminder("");
  };

  return (
    <form
      onSubmit={handleSubmit}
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
          <h2 style={{ margin: 0 }}>Quick planner</h2>
          <p style={{ margin: "0.25rem 0 0", color: "var(--muted)" }}>
            Capture a task or schedule an email so the assistant can watch it for you.
          </p>
        </div>
        <div
          style={{
            background: "rgba(37, 99, 235, 0.08)",
            padding: "0.4rem 0.95rem",
            borderRadius: "999px",
            fontWeight: 600,
            color: "var(--primary)"
          }}
        >
          {type === "task" ? "Task workflow" : "Follow-up email"}
        </div>
      </header>

      <div style={{ display: "flex", gap: "0.5rem" }}>
        {(["task", "email"] satisfies TaskType[]).map((kind) => (
          <button
            type="button"
            key={kind}
            onClick={() => setType(kind)}
            className={clsx("mode-button", type === kind && "is-active")}
            style={{
              flex: 1,
              border: "1px solid var(--border)",
              padding: "0.75rem 1rem",
              borderRadius: "12px",
              fontWeight: 600,
              cursor: "pointer",
              background: type === kind ? "rgba(37, 99, 235, 0.12)" : "transparent",
              color: type === kind ? "var(--primary)" : "inherit"
            }}
          >
            {kind === "task" ? "Task / Reminder" : "Email Follow-up"}
          </button>
        ))}
      </div>

      <div className="grid two">
        <div style={{ display: "grid", gap: "0.75rem" }}>
          <label style={{ display: "grid", gap: "0.35rem" }}>
            <span style={{ fontWeight: 600 }}>Title</span>
            <input
              required
              name="task-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder={template.title || "Draft Q2 roadmap, book flights, etc."}
              style={inputStyle}
            />
          </label>

          {isEmail && (
            <label style={{ display: "grid", gap: "0.35rem" }}>
              <span style={{ fontWeight: 600 }}>Recipient</span>
              <input
                required={isEmail}
                value={recipient}
                onChange={(event) => setRecipient(event.target.value)}
                placeholder="teammate@company.com"
                style={inputStyle}
              />
            </label>
          )}

          <label style={{ display: "grid", gap: "0.35rem" }}>
            <span style={{ fontWeight: 600 }}>Details</span>
            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder={template.description || "Add next steps, context, or notes for your agent"}
              rows={4}
              style={{ ...inputStyle, resize: "vertical", minHeight: "120px" }}
            />
          </label>
        </div>

        <div style={{ display: "grid", gap: "0.75rem" }}>
          <div className="grid two" style={{ gap: "0.75rem" }}>
            <label style={{ display: "grid", gap: "0.35rem" }}>
              <span style={{ fontWeight: 600 }}>Due date</span>
              <input
                type="date"
                value={dueDate}
                onChange={(event) => setDueDate(event.target.value)}
                style={inputStyle}
              />
            </label>
            <label style={{ display: "grid", gap: "0.35rem" }}>
              <span style={{ fontWeight: 600 }}>Time</span>
              <input type="time" value={dueTime} onChange={(event) => setDueTime(event.target.value)} style={inputStyle} />
            </label>
          </div>

          <label style={{ display: "grid", gap: "0.35rem" }}>
            <span style={{ fontWeight: 600 }}>Priority</span>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              {(["low", "medium", "high"] satisfies TaskPriority[]).map((level) => (
                <button
                  type="button"
                  key={level}
                  onClick={() => setPriority(level)}
                  style={{
                    flex: 1,
                    padding: "0.6rem 0.9rem",
                    borderRadius: "10px",
                    border: "1px solid var(--border)",
                    cursor: "pointer",
                    background:
                      priority === level
                        ? level === "high"
                          ? "rgba(220, 38, 38, 0.12)"
                          : level === "medium"
                          ? "rgba(249, 115, 22, 0.12)"
                          : "rgba(22, 163, 74, 0.12)"
                        : "transparent",
                    color:
                      priority === level
                        ? level === "high"
                          ? "var(--danger)"
                          : level === "medium"
                          ? "var(--warning)"
                          : "var(--success)"
                        : "inherit",
                    fontWeight: 600
                  }}
                >
                  {level.charAt(0).toUpperCase() + level.slice(1)}
                </button>
              ))}
            </div>
          </label>

          <div>
            <span style={{ fontWeight: 600 }}>Reminder cadence</span>
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginTop: "0.5rem" }}>
              {[60, 30, 15, 5, 0].map((value) => (
                <button
                  type="button"
                  key={value}
                  onClick={() => toggleReminder(value)}
                  className={clsx("chip", reminders.includes(value) && "is-active")}
                  style={{
                    padding: "0.4rem 0.85rem",
                    borderRadius: "999px",
                    border: reminders.includes(value) ? "1px solid var(--primary)" : "1px solid var(--border)",
                    background: reminders.includes(value) ? "rgba(37, 99, 235, 0.1)" : "transparent",
                    color: reminders.includes(value) ? "var(--primary)" : "inherit",
                    fontWeight: 600,
                    cursor: "pointer"
                  }}
                >
                  {value === 0 ? "At start" : `${value}m before`}
                </button>
              ))}
            </div>
            <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.65rem" }}>
              <input
                type="number"
                min={1}
                placeholder="Custom (min)"
                value={customReminder}
                onChange={(event) => setCustomReminder(event.target.value)}
                style={{ ...inputStyle, maxWidth: "150px" }}
              />
              <button
                type="button"
                onClick={addCustomReminder}
                style={{
                  padding: "0.55rem 1.2rem",
                  borderRadius: "10px",
                  border: "1px solid var(--border)",
                  background: "transparent",
                  cursor: "pointer",
                  fontWeight: 600
                }}
              >
                Add
              </button>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <button
          type="submit"
          disabled={disabled}
          style={{
            padding: "0.85rem 1.8rem",
            borderRadius: "14px",
            border: "none",
            background: disabled ? "rgba(148, 163, 184, 0.25)" : "var(--primary)",
            color: disabled ? "rgba(15, 23, 42, 0.6)" : "#fff",
            fontWeight: 700,
            cursor: disabled ? "not-allowed" : "pointer",
            transition: "transform 0.15s ease"
          }}
        >
          Save to queue
        </button>
      </div>
    </form>
  );
}

const inputStyle: React.CSSProperties = {
  borderRadius: "12px",
  border: "1px solid var(--border)",
  padding: "0.75rem 1rem",
  fontSize: "1rem",
  background: "rgba(148, 163, 184, 0.08)",
  outline: "none"
};
