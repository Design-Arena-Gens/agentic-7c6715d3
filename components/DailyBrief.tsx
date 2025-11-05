'use client';

import { summarizeDay } from "@/lib/utils";
import type { Task } from "@/lib/types";

interface DailyBriefProps {
  tasks: Task[];
}

export function DailyBrief({ tasks }: DailyBriefProps) {
  const summary = summarizeDay(tasks);

  return (
    <section
      id="daily-review"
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
          <h2 style={{ margin: 0 }}>Today&apos;s brief</h2>
          <p style={{ margin: "0.25rem 0 0", color: "var(--muted)" }}>
            A quick pulse on what your agent is prioritizing for you today.
          </p>
        </div>
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <StatCard label="Total" value={summary.count.toString()} tone="primary" />
          <StatCard label="Completed" value={summary.completed.toString()} tone="success" />
        </div>
      </header>

      <div
        style={{
          borderRadius: "16px",
          background: "linear-gradient(135deg, rgba(37, 99, 235, 0.08), rgba(37, 99, 235, 0.18))",
          padding: "1.25rem 1.5rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        <div>
          <div style={{ fontSize: "0.9rem", color: "var(--muted)", fontWeight: 600 }}>Agent focus</div>
          <div style={{ fontSize: "1.25rem", fontWeight: 700, marginTop: "0.4rem" }}>{summary.focusTitle}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ color: "var(--muted)", fontSize: "0.9rem", fontWeight: 600 }}>First event</div>
          <div style={{ fontSize: "1.25rem", fontWeight: 700, marginTop: "0.3rem" }}>
            {summary.firstEventTime ?? "Open schedule"}
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCard({
  label,
  value,
  tone
}: {
  label: string;
  value: string;
  tone: "primary" | "success";
}) {
  const toneColor = tone === "primary" ? "var(--primary)" : "var(--success)";
  return (
    <div
      style={{
        borderRadius: "14px",
        padding: "0.85rem 1rem",
        border: `1px solid ${toneColor}`,
        color: toneColor,
        fontWeight: 700,
        minWidth: "80px",
        textAlign: "center"
      }}
    >
      <div style={{ fontSize: "0.8rem", textTransform: "uppercase" }}>{label}</div>
      <div style={{ fontSize: "1.25rem" }}>{value}</div>
    </div>
  );
}
