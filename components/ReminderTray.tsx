'use client';

import { ReminderNotice } from "@/hooks/useReminders";

interface ReminderTrayProps {
  notices: ReminderNotice[];
  onDismiss: (id: string) => void;
}

export function ReminderTray({ notices, onDismiss }: ReminderTrayProps) {
  if (!notices.length) {
    return null;
  }

  return (
    <aside
      style={{
        position: "fixed",
        bottom: "2rem",
        right: "2rem",
        display: "grid",
        gap: "1rem",
        zIndex: 1000,
        maxWidth: "320px"
      }}
    >
      {notices.slice(-3).map((notice) => (
        <div
          key={notice.id}
          className="shadow-sm"
          style={{
            background: "var(--surface)",
            borderRadius: "16px",
            border: "1px solid rgba(37, 99, 235, 0.2)",
            padding: "1rem 1.25rem"
          }}
        >
          <div style={{ fontSize: "0.8rem", textTransform: "uppercase", color: "var(--primary)", fontWeight: 700 }}>
            Reminder
          </div>
          <div style={{ fontSize: "1rem", fontWeight: 600, marginTop: "0.35rem" }}>{notice.message}</div>
          <button
            type="button"
            onClick={() => onDismiss(notice.id)}
            style={{
              marginTop: "0.9rem",
              border: "none",
              background: "rgba(37, 99, 235, 0.1)",
              color: "var(--primary)",
              padding: "0.5rem 0.85rem",
              borderRadius: "10px",
              fontWeight: 600,
              cursor: "pointer"
            }}
          >
            Got it
          </button>
        </div>
      ))}
    </aside>
  );
}
