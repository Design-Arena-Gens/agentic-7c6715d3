'use client';

import Link from "next/link";

interface HeaderProps {
  onAddQuickTask(): void;
}

export function Header({ onAddQuickTask }: HeaderProps) {
  return (
    <header className="container" style={{ padding: "2.5rem 0 1.5rem" }}>
      <div
        className="surface shadow-sm"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "1.75rem",
          borderRadius: "20px"
        }}
      >
        <div>
          <div className="pill">Personal Workflow Agent</div>
          <h1 style={{ fontSize: "2.2rem", margin: "1rem 0 0.75rem" }}>
            Stay ahead of your schedule
          </h1>
          <p style={{ color: "var(--muted)", margin: 0, maxWidth: "520px" }}>
            Plan tasks, queue up mails, and let your assistant keep tabs on everything that matters today.
          </p>
        </div>
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <button
            type="button"
            onClick={onAddQuickTask}
            style={{
              padding: "0.85rem 1.4rem",
              borderRadius: "12px",
              border: "none",
              background: "var(--primary)",
              color: "#fff",
              fontWeight: 600,
              cursor: "pointer"
            }}
          >
            New task
          </button>
          <Link
            href="#daily-review"
            style={{
              padding: "0.85rem 1.4rem",
              borderRadius: "12px",
              border: "1px solid var(--border)",
              fontWeight: 600
            }}
          >
            Today&apos;s review
          </Link>
        </div>
      </div>
    </header>
  );
}
