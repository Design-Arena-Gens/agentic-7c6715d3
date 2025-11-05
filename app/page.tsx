'use client';

import { useCallback, useMemo } from "react";
import { addDays, set } from "date-fns";
import { Header } from "@/components/Header";
import { TaskComposer } from "@/components/TaskComposer";
import { ScheduleOverview } from "@/components/ScheduleOverview";
import { TaskBoard } from "@/components/TaskBoard";
import { DailyBrief } from "@/components/DailyBrief";
import { ReminderTray } from "@/components/ReminderTray";
import { usePersistentState } from "@/hooks/usePersistentState";
import { useReminders } from "@/hooks/useReminders";
import type { Task, TaskPriority, TaskType } from "@/lib/types";

const seededTasks: Task[] = (() => {
  const createId = () => `${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`;
  const now = new Date();

  const todayAt = (hours: number, minutes: number) =>
    set(now, { hours, minutes, seconds: 0, milliseconds: 0 }).toISOString().split("T")[0];

  const tomorrow = addDays(now, 1);
  const nextWeek = addDays(now, 5);

  return [
    {
      id: createId(),
      title: "Prepare team sync notes",
      description: "Pull metrics from Monday board and highlight blockers for the growth pod.",
      type: "task",
      dueDate: todayAt(10, 30),
      dueTime: "10:30",
      priority: "high",
      reminders: [60, 15, 5],
      status: "pending",
      createdAt: now.toISOString()
    },
    {
      id: createId(),
      title: "Follow up on budget approval",
      description: "Send finance an update with the revised spreadsheet and new hiring timeline.",
      type: "email",
      recipient: "finance@company.com",
      dueDate: tomorrow.toISOString().split("T")[0],
      dueTime: "09:00",
      priority: "medium",
      reminders: [30, 10],
      status: "pending",
      createdAt: now.toISOString()
    },
    {
      id: createId(),
      title: "Schedule design QA run",
      description: "Coordinate with design and QA to lock a slot next week and share acceptance criteria.",
      type: "task",
      dueDate: nextWeek.toISOString().split("T")[0],
      dueTime: "14:00",
      priority: "low",
      reminders: [120, 30],
      status: "pending",
      createdAt: now.toISOString()
    }
  ];
})();

export default function Home() {
  const [tasks, setTasks] = usePersistentState<Task[]>("agentic-queue", seededTasks);
  const { notices, dismiss } = useReminders(tasks);

  const createTask = useCallback(
    (payload: {
      title: string;
      description: string;
      type: TaskType;
      recipient?: string;
      dueDate?: string;
      dueTime?: string;
      priority: TaskPriority;
      reminders: number[];
    }) => {
      setTasks((current) => [
        {
          id: `${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`,
          createdAt: new Date().toISOString(),
          status: "pending",
          ...payload
        },
        ...current
      ]);

      window.setTimeout(() => {
        const input = document.querySelector<HTMLInputElement>('input[name="task-title"]');
        input?.focus();
      }, 0);
    },
    [setTasks]
  );

  const updateTask = useCallback(
    (taskId: string, patch: Partial<Task>) => {
      setTasks((current) => current.map((task) => (task.id === taskId ? { ...task, ...patch } : task)));
    },
    [setTasks]
  );

  const deleteTask = useCallback(
    (taskId: string) => {
      setTasks((current) => current.filter((task) => task.id !== taskId));
    },
    [setTasks]
  );

  const upcoming = useMemo(() => tasks.filter((task) => task.status !== "completed"), [tasks]);

  return (
    <>
      <main style={{ paddingBottom: "4rem" }}>
        <Header
          onAddQuickTask={() => {
            document.querySelector<HTMLInputElement>('input[name=\"task-title\"]')?.focus();
            document.getElementById("quick-planner")?.scrollIntoView({ behavior: "smooth", block: "center" });
          }}
        />

        <div className="container" style={{ display: "grid", gap: "2rem" }}>
          <section id="quick-planner" className="grid two">
            <TaskComposer onCreateTask={createTask} />
            <ScheduleOverview tasks={upcoming} />
          </section>

          <DailyBrief tasks={tasks} />

          <TaskBoard tasks={tasks} onUpdateTask={updateTask} onDeleteTask={deleteTask} />
        </div>
      </main>

      <ReminderTray notices={notices} onDismiss={dismiss} />
    </>
  );
}
