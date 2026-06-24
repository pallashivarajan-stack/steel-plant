import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";
import { PageHeader } from "@/components/erp/portal-shell";
import { getEmployee, tasks, type TaskStatus } from "@/lib/erp-data";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Play, Upload, Send } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/employee/tasks")({ component: TasksPage });

const TABS: { key: TaskStatus | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "upcoming", label: "Upcoming" },
  { key: "in_progress", label: "Active" },
  { key: "completed", label: "Completed" },
  { key: "reassigned", label: "Reassigned" },
];

function TasksPage() {
  const { user } = useAuth();
  const [tab, setTab] = useState<(typeof TABS)[number]["key"]>("all");
  const mine = tasks.filter((t) => t.assigneeId === user!.id);
  const list = tab === "all" ? mine : mine.filter((t) => t.status === tab);

  return (
    <div className="space-y-6 animate-fade-up">
      <PageHeader title="My Tasks" subtitle={`${mine.length} assigned tasks`} />
      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-xs font-semibold transition",
              tab === t.key
                ? "border-accent bg-accent text-[oklch(0.16_0.04_255)]"
                : "bg-card text-muted-foreground hover:text-foreground",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {list.map((t) => (
          <div key={t.id} className="rounded-2xl border bg-card p-5 transition hover:shadow-luxe">
            <div className="flex items-start justify-between">
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider",
                  t.priority === "critical"
                    ? "bg-destructive/15 text-destructive"
                    : t.priority === "high"
                      ? "bg-[oklch(0.78_0.17_55)]/15 text-[oklch(0.55_0.17_45)]"
                      : t.priority === "medium"
                        ? "bg-[oklch(0.7_0.14_220)]/15 text-[oklch(0.45_0.14_230)]"
                        : "bg-secondary text-muted-foreground",
                )}
              >
                {t.priority}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                {t.status.replace("_", " ")}
              </span>
            </div>
            <h3 className="mt-3 font-display text-base font-bold">{t.title}</h3>
            <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{t.description}</p>
            <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <Calendar className="size-3" />{" "}
                {new Date(t.dueDate).toLocaleDateString(undefined, {
                  month: "short",
                  day: "numeric",
                })}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="size-3" /> {t.estHours}h
              </span>
            </div>
            <div className="mt-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-bold">{t.progress}%</span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full rounded-full gradient-accent"
                  style={{ width: `${t.progress}%` }}
                />
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button
                size="sm"
                className="rounded-lg gradient-accent text-[oklch(0.16_0.04_255)] font-bold hover:opacity-95"
              >
                <Play className="mr-1 size-3" /> Start
              </Button>
              <Button size="sm" variant="outline" className="rounded-lg">
                <Upload className="mr-1 size-3" /> Upload
              </Button>
              <Button size="sm" variant="outline" className="rounded-lg">
                <Send className="mr-1 size-3" /> Submit
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
