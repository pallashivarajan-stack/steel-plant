import React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";
import { PageHeader } from "@/components/erp/portal-shell";
import {
  getEmployee,
  getShift,
  employees as allEmployees,
  tasks as allTasks,
  type Task,
  type Employee,
  type Shift,
} from "@/lib/erp-data";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Calendar,
  Clock,
  Play,
  Upload,
  Send,
  CheckCircle2,
  AlertCircle,
  Moon,
  Sun,
  Sunset,
  Users,
  ListChecks,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/employee/tasks")({ component: TasksPage });

const shiftCycle = ["s1", "s2", "s3"];

function getShiftIcon(type: string) {
  switch (type) {
    case "morning": return <Sun className="size-4" />;
    case "evening": return <Sunset className="size-4" />;
    case "night": return <Moon className="size-4" />;
    default: return <Clock className="size-4" />;
  }
}

function getShiftGradient(type: string) {
  switch (type) {
    case "morning": return "gradient-accent";
    case "evening": return "gradient-navy";
    case "night": return "from-indigo-900 via-purple-900 to-slate-900";
    default: return "gradient-navy";
  }
}

function getPreviousShifts(currentShiftId: string): Shift[] {
  const idx = shiftCycle.indexOf(currentShiftId);
  const prev1 = shiftCycle[(idx + 2) % 3];
  const prev2 = shiftCycle[(idx + 1) % 3];
  return [getShift(prev1)!, getShift(prev2)!];
}

const priorityStyle: Record<string, string> = {
  critical: "bg-destructive/15 text-destructive",
  high: "bg-[oklch(0.78_0.17_55)]/15 text-[oklch(0.55_0.17_45)]",
  medium: "bg-[oklch(0.7_0.14_220)]/15 text-[oklch(0.45_0.14_230)]",
  low: "bg-secondary text-muted-foreground",
};

function TaskDetailDialog({ task, assignee }: { task: Task; assignee?: Employee }) {
  const shift = getShift(task.shiftId);
  return (
    <DialogContent className="sm:max-w-lg">
      <DialogHeader>
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider",
              priorityStyle[task.priority],
            )}
          >
            {task.priority}
          </span>
          <DialogTitle className="text-base">{task.title}</DialogTitle>
        </div>
        <DialogDescription>{task.description}</DialogDescription>
      </DialogHeader>
      <div className="space-y-4">
        <div className="flex items-center justify-between rounded-xl border bg-secondary/30 p-3">
          <div className="flex items-center gap-3">
            <Avatar className="size-10">
              <AvatarImage src={assignee?.avatar} />
              <AvatarFallback>{assignee?.name?.[0] ?? "?"}</AvatarFallback>
            </Avatar>
            <div>
              <div className="text-sm font-semibold">{assignee?.name ?? "Unassigned"}</div>
              <div className="text-xs text-muted-foreground">{assignee?.id ?? "—"} · {shift?.name ?? "—"} shift</div>
            </div>
          </div>
          <span className="text-[10px] font-bold text-muted-foreground">{task.id}</span>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg border p-3">
            <div className="text-xs text-muted-foreground">Status</div>
            <div className="mt-1 font-semibold capitalize">{task.status.replace("_", " ")}</div>
          </div>
          <div className="rounded-lg border p-3">
            <div className="text-xs text-muted-foreground">Due</div>
            <div className="mt-1 font-semibold">
              {new Date(task.dueDate).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}
            </div>
          </div>
          <div className="rounded-lg border p-3">
            <div className="text-xs text-muted-foreground">Est. Hours</div>
            <div className="mt-1 font-semibold">{task.estHours}h</div>
          </div>
          <div className="rounded-lg border p-3">
            <div className="text-xs text-muted-foreground">Progress</div>
            <div className="mt-1 font-semibold">{task.progress}%</div>
          </div>
        </div>

        <div>
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-bold">{task.progress}%</span>
          </div>
          <Progress value={task.progress} className="h-2" />
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
          <AlertCircle className="size-4 shrink-0" />
          <span>
            {task.status === "completed"
              ? "This task was completed in the previous shift."
              : `Needs to be completed. ${task.progress}% done — ${task.estHours} hrs estimated.`}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button size="sm" className="rounded-lg gradient-accent text-[oklch(0.16_0.04_255)] font-bold hover:opacity-95">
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
    </DialogContent>
  );
}

function TaskCard({ task, assignee, compact }: { task: Task; assignee?: Employee; compact?: boolean }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className={cn(
          "cursor-pointer rounded-2xl border bg-card transition hover:shadow-luxe",
          compact ? "p-4" : "p-5",
        )}>
          <div className="flex items-start justify-between">
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider",
                priorityStyle[task.priority],
              )}
            >
              {task.priority}
            </span>
            <Badge
              variant={
                task.status === "completed" ? "default"
                : task.status === "overdue" ? "destructive"
                : task.status === "in_progress" ? "secondary"
                : "outline"
              }
              className="text-[9px]"
            >
              {task.status === "completed" ? "Done"
              : task.status === "in_progress" ? "In Progress"
              : task.status === "overdue" ? "Overdue"
              : task.status === "under_review" ? "Review"
              : task.status === "reassigned" ? "Reassigned"
              : "Upcoming"}
            </Badge>
          </div>
          <h3 className={cn("mt-2 font-display font-bold", compact ? "text-sm" : "text-base")}>
            {task.title}
          </h3>
          <p className={cn("mt-1 line-clamp-2 text-muted-foreground", compact ? "text-[11px]" : "text-xs")}>
            {task.description}
          </p>

          {assignee && (
            <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
              <Avatar className="size-5">
                <AvatarImage src={assignee.avatar} />
                <AvatarFallback className="text-[8px]">{assignee.name[0]}</AvatarFallback>
              </Avatar>
              <span className="truncate">{assignee.name}</span>
            </div>
          )}

          <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Calendar className="size-3" />
              {new Date(task.dueDate).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="size-3" /> {task.estHours}h
            </span>
          </div>

          {task.status !== "completed" && (
            <div className="mt-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-bold">{task.progress}%</span>
              </div>
              <Progress value={task.progress} className="mt-1 h-1.5" />
            </div>
          )}

          {task.status === "completed" && (
            <div className="mt-2 flex items-center gap-1.5 text-xs font-bold text-green-600">
              <CheckCircle2 className="size-3.5" /> Completed
            </div>
          )}

          {task.status !== "completed" && task.status !== "overdue" && !compact && (
            <div className="mt-3 flex flex-wrap gap-2">
              <Button size="sm" className="rounded-lg gradient-accent text-[oklch(0.16_0.04_255)] font-bold hover:opacity-95">
                <Play className="mr-1 size-3" /> Start
              </Button>
              <Button size="sm" variant="outline" className="rounded-lg">
                <Upload className="mr-1 size-3" /> Upload
              </Button>
              <Button size="sm" variant="outline" className="rounded-lg">
                <Send className="mr-1 size-3" /> Submit
              </Button>
            </div>
          )}
        </div>
      </DialogTrigger>
      <TaskDetailDialog task={task} assignee={assignee} />
    </Dialog>
  );
}

function ShiftSection({
  shift,
  tasks,
  employeesInShift,
  isCurrentShift,
}: {
  shift: Shift;
  tasks: Task[];
  employeesInShift: Employee[];
  isCurrentShift?: boolean;
}) {
  const completed = tasks.filter((t) => t.status === "completed");
  const pending = tasks.filter((t) => t.status !== "completed");
  const overdue = tasks.filter((t) => t.status === "overdue");
  const completionRate = tasks.length > 0 ? Math.round((completed.length / tasks.length) * 100) : 0;

  return (
    <div className="rounded-2xl border bg-card overflow-hidden">
      {/* Shift header */}
      <div className={cn(
        "p-5 text-white",
        isCurrentShift ? "gradient-accent" : getShiftGradient(shift.type),
      )}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-xl bg-white/20">
              {getShiftIcon(shift.type)}
            </div>
            <div>
              <h3 className="font-display text-lg font-bold">
                {isCurrentShift ? "My Shift" : shift.name}
              </h3>
              <p className="text-sm text-white/70">
                {shift.start} – {shift.end} · {shift.type} · {employeesInShift.length} workers
              </p>
            </div>
          </div>
          {!isCurrentShift && (
            <div className="hidden sm:flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs">
              <ArrowRight className="size-3" /> Handover
            </div>
          )}
        </div>
        {/* Stats row */}
        <div className="mt-4 grid grid-cols-4 gap-2">
          <div className="rounded-lg bg-white/10 p-2 text-center backdrop-blur">
            <div className="text-lg font-bold">{tasks.length}</div>
            <div className="text-[10px] text-white/60">Total</div>
          </div>
          <div className="rounded-lg bg-white/10 p-2 text-center backdrop-blur">
            <div className="text-lg font-bold text-green-300">{completed.length}</div>
            <div className="text-[10px] text-white/60">Done</div>
          </div>
          <div className="rounded-lg bg-white/10 p-2 text-center backdrop-blur">
            <div className="text-lg font-bold text-amber-300">{pending.length}</div>
            <div className="text-[10px] text-white/60">Pending</div>
          </div>
          <div className="rounded-lg bg-white/10 p-2 text-center backdrop-blur">
            <div className="text-lg font-bold text-red-300">{overdue.length}</div>
            <div className="text-[10px] text-white/60">Overdue</div>
          </div>
        </div>
        {/* Completion bar */}
        <div className="mt-3">
          <div className="flex items-center justify-between text-xs text-white/70">
            <span>Shift completion</span>
            <span className="font-bold">{completionRate}%</span>
          </div>
          <Progress value={completionRate} className="mt-1 h-1.5 bg-white/20 [&>*]:bg-white" />
        </div>
      </div>

      {/* Task list */}
      <div className="p-5">
        {tasks.length === 0 ? (
          <div className="flex flex-col items-center py-6 text-center text-sm text-muted-foreground">
            <CheckCircle2 className="size-8 text-green-500" />
            <p className="mt-2 font-semibold">No tasks</p>
          </div>
        ) : (
          <>
            {/* Completed tasks summary */}
            {completed.length > 0 && (
              <div className="mb-4">
                <h4 className="mb-2 flex items-center gap-1.5 text-xs font-bold text-green-600">
                  <CheckCircle2 className="size-3.5" /> Completed ({completed.length})
                </h4>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {completed.map((t) => (
                    <TaskCard key={t.id} task={t} assignee={getEmployee(t.assigneeId)} compact />
                  ))}
                </div>
              </div>
            )}

            {/* Pending tasks */}
            {pending.length > 0 && (
              <div>
                <h4 className="mb-2 flex items-center gap-1.5 text-xs font-bold text-amber-600">
                  <AlertCircle className="size-3.5" /> Pending — needs completion ({pending.length})
                </h4>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {pending.map((t) => (
                    <TaskCard key={t.id} task={t} assignee={getEmployee(t.assigneeId)} compact />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function TasksPage() {
  const { user } = useAuth();
  const emp = getEmployee(user!.id)!;
  const currentShift = getShift(emp.shiftId)!;

  const prevShifts = getPreviousShifts(emp.shiftId);

  const myTasks = allTasks.filter((t) => t.assigneeId === emp.id);
  const myShiftEmployees = allEmployees.filter((e) => e.shiftId === emp.shiftId);

  const handoverSections = prevShifts.map((shift) => {
    const shiftEmployees = allEmployees.filter((e) => e.shiftId === shift.id);
    const shiftTasks = allTasks.filter((t) =>
      shiftEmployees.some((e) => e.id === t.assigneeId),
    );
    return { shift, employees: shiftEmployees, tasks: shiftTasks };
  });

  return (
    <div className="space-y-6 animate-fade-up">
      <PageHeader
        title="My Tasks"
        subtitle={`${currentShift.name} · ${currentShift.start}–${currentShift.end}`}
      />

      {/* Overview strip */}
      <div className="flex flex-wrap gap-3 rounded-2xl border bg-card p-4">
        <div className="flex items-center gap-2 text-sm">
          <Users className="size-4 text-muted-foreground" />
          <span className="text-muted-foreground">My shift:</span>
          <span className="font-bold">{currentShift.name}</span>
          <span className="text-xs text-muted-foreground">({myShiftEmployees.length} workers)</span>
        </div>
        <div className="hidden sm:block text-muted-foreground">|</div>
        <div className="flex items-center gap-2 text-sm">
          <ListChecks className="size-4 text-muted-foreground" />
          <span className="text-muted-foreground">My tasks:</span>
          <span className="font-bold">{myTasks.length}</span>
          <span className="text-xs text-muted-foreground">
            ({myTasks.filter((t) => t.status === "completed").length} completed)
          </span>
        </div>
        {handoverSections.map(({ shift, tasks }) => (
          <React.Fragment key={shift.id}>
            <div className="hidden sm:block text-muted-foreground">|</div>
            <div className="flex items-center gap-2 text-sm">
              {getShiftIcon(shift.type)}
              <span className="text-muted-foreground">{shift.name}:</span>
              <span className="font-bold">{tasks.filter((t) => t.status !== "completed").length}</span>
              <span className="text-xs text-muted-foreground">pending</span>
            </div>
          </React.Fragment>
        ))}
      </div>

      {/* Previous shift handover sections */}
      {handoverSections.map(({ shift, employees, tasks }) => (
        <ShiftSection
          key={shift.id}
          shift={shift}
          tasks={tasks}
          employeesInShift={employees}
        />
      ))}

      {/* Current employee tasks */}
      <ShiftSection
        shift={currentShift}
        tasks={myTasks}
        employeesInShift={myShiftEmployees}
        isCurrentShift
      />
    </div>
  );
}
