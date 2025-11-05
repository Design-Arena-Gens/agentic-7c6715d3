import { useEffect, useRef, useState } from "react";
import { buildDueDateTime } from "@/lib/utils";
import type { Task } from "@/lib/types";

interface ReminderNotice {
  id: string;
  taskId: string;
  message: string;
  createdAt: string;
}

export function useReminders(tasks: Task[]) {
  const [notices, setNotices] = useState<ReminderNotice[]>([]);
  const lastTriggered = useRef<Set<string>>(new Set());

  useEffect(() => {
    const interval = window.setInterval(() => {
      const now = Date.now();

      tasks.forEach((task) => {
        if (!task.dueDate || !task.reminders.length) {
          return;
        }

        const due = buildDueDateTime(task)?.getTime();
        if (!due) {
          return;
        }

        task.reminders.forEach((offset) => {
          const triggerAt = due - offset * 60 * 1000;
          const key = `${task.id}_${offset}`;

          if (triggerAt <= now && !lastTriggered.current.has(key) && triggerAt >= now - 60 * 1000) {
            lastTriggered.current.add(key);
            setNotices((prev) => [
              ...prev,
              {
                id: `${key}_${now}`,
                taskId: task.id,
                message: buildMessage(task, offset),
                createdAt: new Date().toISOString()
              }
            ]);
          }
        });
      });
    }, 30 * 1000);

    return () => window.clearInterval(interval);
  }, [tasks]);

  const dismiss = (id: string) => {
    setNotices((prev) => prev.filter((notice) => notice.id !== id));
  };

  return { notices, dismiss };
}

function buildMessage(task: Task, offset: number) {
  if (offset === 0) {
    return `${task.title} is due now`;
  }

  if (offset < 60) {
    return `${task.title} starts in ${offset} minutes`;
  }

  const hours = Math.floor(offset / 60);
  const minutes = offset % 60;
  if (minutes === 0) {
    return `${task.title} starts in ${hours} hour${hours > 1 ? "s" : ""}`;
  }

  return `${task.title} starts in ${hours}h ${minutes}m`;
}

export type { ReminderNotice };
