import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";
import { PageHeader } from "@/components/erp/portal-shell";
import {
  getEmployee,
  getDepartment,
  getRole,
  getShift,
  employees as allEmployees,
  tasks as allTasks,
  type Employee,
  type Task,
  type Shift,
} from "@/lib/erp-data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Building2,
  CheckCircle2,
  Clock,
  ListTodo,
  Calendar,
  Moon,
  Sun,
  Sunset,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/employee/department")({ component: DeptPage });

function getShiftIcon(type: string) {
  switch (type) {
    case "morning": return <Sun className="size-4" />;
    case "evening": return <Sunset className="size-4" />;
    case "night": return <Moon className="size-4" />;
    default: return <Clock className="size-4" />;
  }
}

function MemberDetailDialog({ member, tasks }: { member: Employee; tasks: Task[] }) {
  const role = getRole(member.roleId);
  const shift = getShift(member.shiftId);
  const inProgress = tasks.filter((t) => t.status === "in_progress" || t.status === "under_review");
  const completed = tasks.filter((t) => t.status === "completed");
  const overdue = tasks.filter((t) => t.status === "overdue");

  return (
    <DialogContent className="sm:max-w-xl">
      <DialogHeader>
        <div className="flex items-center gap-4">
          <Avatar className="size-14">
            <AvatarImage src={member.avatar} />
            <AvatarFallback className="text-lg">{member.name[0]}</AvatarFallback>
          </Avatar>
          <div>
            <DialogTitle>{member.name}</DialogTitle>
            <DialogDescription>
              {member.id} · {role?.name ?? "—"} · {shift?.name ?? "—"}
            </DialogDescription>
          </div>
        </div>
      </DialogHeader>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg border p-3">
            <div className="text-xs text-muted-foreground">Shift</div>
            <div className="mt-1 flex items-center gap-1.5 font-semibold">
              {shift ? getShiftIcon(shift.type) : null}
              {shift?.name ?? "—"} ({shift?.start ?? ""}–{shift?.end ?? ""})
            </div>
          </div>
          <div className="rounded-lg border p-3">
            <div className="text-xs text-muted-foreground">Department</div>
            <div className="mt-1 font-semibold">
              {getDepartment(member.departmentId)?.name ?? "—"}
            </div>
          </div>
          <div className="rounded-lg border p-3">
            <div className="text-xs text-muted-foreground">Performance</div>
            <div className="mt-1 font-semibold">{member.performance}%</div>
          </div>
          <div className="rounded-lg border p-3">
            <div className="text-xs text-muted-foreground">Attendance</div>
            <div className="mt-1 font-semibold">{member.attendance}%</div>
          </div>
          <div className="rounded-lg border p-3">
            <div className="text-xs text-muted-foreground">Task Completion</div>
            <div className="mt-1 font-semibold">{member.taskCompletion}%</div>
          </div>
          <div className="rounded-lg border p-3">
            <div className="text-xs text-muted-foreground">Status</div>
            <Badge
              variant={
                member.status === "active" ? "default"
                : member.status === "on_leave" ? "secondary"
                : "destructive"
              }
              className="mt-1"
            >
              {member.status.replace("_", " ")}
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="flex flex-col items-center rounded-xl bg-green-50 p-3 text-center dark:bg-green-950/20">
            <CheckCircle2 className="size-5 text-green-600" />
            <span className="mt-1 text-lg font-bold text-green-600">{completed.length}</span>
            <span className="text-[10px] text-muted-foreground">Completed</span>
          </div>
          <div className="flex flex-col items-center rounded-xl bg-amber-50 p-3 text-center dark:bg-amber-950/20">
            <Clock className="size-5 text-amber-600" />
            <span className="mt-1 text-lg font-bold text-amber-600">{inProgress.length}</span>
            <span className="text-[10px] text-muted-foreground">In Progress</span>
          </div>
          <div className="flex flex-col items-center rounded-xl bg-red-50 p-3 text-center dark:bg-red-950/20">
            <ListTodo className="size-5 text-red-600" />
            <span className="mt-1 text-lg font-bold text-red-600">{overdue.length}</span>
            <span className="text-[10px] text-muted-foreground">Overdue</span>
          </div>
        </div>

        {tasks.length > 0 && (
          <div>
            <h4 className="mb-2 text-sm font-bold">All Tasks ({tasks.length})</h4>
            <div className="max-h-52 space-y-2 overflow-y-auto">
              {tasks.map((t) => (
                <div
                  key={t.id}
                  className="flex items-center justify-between rounded-lg border p-2.5 text-xs"
                >
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-semibold">{t.title}</div>
                    <div className="mt-0.5 flex items-center gap-2 text-muted-foreground">
                      <span>{t.status.replace("_", " ")}</span>
                      <span>·</span>
                      <Calendar className="size-3" />
                      <span>{new Date(t.dueDate).toLocaleDateString(undefined, { month: "short", day: "numeric" })}</span>
                      <span>·</span>
                      <span>{t.progress}%</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-16 overflow-hidden rounded-full bg-secondary">
                      <div
                        className={cn(
                          "h-full rounded-full",
                          t.status === "completed" ? "bg-green-500"
                          : t.status === "overdue" ? "bg-red-500"
                          : "bg-amber-500",
                        )}
                        style={{ width: `${t.progress}%` }}
                      />
                    </div>
                    <Badge
                      variant={
                        t.priority === "high" || t.priority === "critical"
                          ? "destructive" : "secondary"
                      }
                      className="text-[9px]"
                    >
                      {t.priority}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between rounded-lg border bg-secondary/30 p-3 text-xs">
          <span className="text-muted-foreground">Total</span>
          <span className="font-bold">{tasks.length}</span>
          <span className="text-muted-foreground">Done</span>
          <span className="font-bold text-green-600">{completed.length}</span>
          <span className="text-muted-foreground">Rate</span>
          <span className="font-bold">
            {tasks.length > 0 ? Math.round((completed.length / tasks.length) * 100) : 0}%
          </span>
        </div>
      </div>
    </DialogContent>
  );
}

function ShiftGroupCard({
  shift,
  members,
  totalTasks,
  completedTasks,
  pendingTasks,
}: {
  shift: Shift;
  members: Employee[];
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
}) {
  const rate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  return (
    <div className="rounded-2xl border bg-card overflow-hidden">
      <div className={cn(
        "p-4 text-white",
        shift.type === "morning" ? "gradient-accent"
        : shift.type === "evening" ? "gradient-navy"
        : "from-indigo-900 via-purple-900 to-slate-900 bg-gradient-to-r",
      )}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="grid size-8 place-items-center rounded-lg bg-white/20">
              {getShiftIcon(shift.type)}
            </div>
            <div>
              <h4 className="font-display font-bold">{shift.name}</h4>
              <p className="text-[10px] text-white/70">{shift.start}–{shift.end}</p>
            </div>
          </div>
          <div className="flex -space-x-2">
            {members.slice(0, 4).map((m) => (
              <Avatar key={m.id} className="size-7 border-2 border-white/30">
                <AvatarImage src={m.avatar} />
                <AvatarFallback className="text-[9px]">{m.name[0]}</AvatarFallback>
              </Avatar>
            ))}
            {members.length > 4 && (
              <div className="grid size-7 place-items-center rounded-full border-2 border-white/30 bg-white/20 text-[9px] font-bold">
                +{members.length - 4}
              </div>
            )}
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="rounded-lg bg-white/10 p-1.5 text-center">
            <div className="text-sm font-bold">{totalTasks}</div>
            <div className="text-[9px] text-white/60">Tasks</div>
          </div>
          <div className="rounded-lg bg-white/10 p-1.5 text-center">
            <div className="text-sm font-bold text-green-300">{completedTasks}</div>
            <div className="text-[9px] text-white/60">Done</div>
          </div>
          <div className="rounded-lg bg-white/10 p-1.5 text-center">
            <div className="text-sm font-bold text-amber-300">{pendingTasks}</div>
            <div className="text-[9px] text-white/60">Pending</div>
          </div>
        </div>
        <div className="mt-2">
          <div className="flex items-center justify-between text-[9px] text-white/70">
            <span>Completion</span>
            <span className="font-bold">{rate}%</span>
          </div>
          <Progress value={rate} className="mt-0.5 h-1 bg-white/20 [&>*]:bg-white" />
        </div>
      </div>
    </div>
  );
}

function DeptPage() {
  const { user } = useAuth();
  const e = getEmployee(user!.id)!;
  const d = getDepartment(e.departmentId)!;
  const team = allEmployees.filter((emp) => emp.departmentId === d.id);
  const present = team.filter((emp) => emp.status === "active").length;

  // Group team members by shift
  const shiftsInDept = [...new Set(team.map((m) => m.shiftId))].map((sid) => getShift(sid)!).filter(Boolean);
  const shiftGroups = shiftsInDept.map((shift) => {
    const members = team.filter((m) => m.shiftId === shift.id);
    const allShiftTasks = allTasks.filter((t) =>
      members.some((m) => m.id === t.assigneeId),
    );
    return {
      shift,
      members,
      totalTasks: allShiftTasks.length,
      completedTasks: allShiftTasks.filter((t) => t.status === "completed").length,
      pendingTasks: allShiftTasks.filter((t) => t.status !== "completed").length,
      tasks: allShiftTasks,
    };
  });

  // Per-member stats
  const teamTaskStats = team.map((member) => {
    const memberTasks = allTasks.filter((t) => t.assigneeId === member.id);
    return {
      member,
      total: memberTasks.length,
      inProgress: memberTasks.filter(
        (t) => t.status === "in_progress" || t.status === "under_review",
      ).length,
      completed: memberTasks.filter((t) => t.status === "completed").length,
      overdue: memberTasks.filter((t) => t.status === "overdue").length,
      tasks: memberTasks,
    };
  });

  const totalTasks = teamTaskStats.reduce((a, b) => a + b.total, 0);
  const completedTasks = teamTaskStats.reduce((a, b) => a + b.completed, 0);

  return (
    <div className="space-y-6 animate-fade-up">
      <PageHeader title="My Department" subtitle={d.name} />

      {/* Department Header */}
      <div className="overflow-hidden rounded-3xl border bg-card">
        <div className="gradient-navy p-6 text-white sm:p-8">
          <div className="flex items-center gap-4">
            <div
              className="grid size-14 place-items-center rounded-2xl text-white shadow-luxe"
              style={{ background: d.color }}
            >
              <Building2 className="size-6" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight">{d.name}</h2>
              <p className="text-sm text-white/70">Led by {d.head}</p>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-4 gap-3">
            <Stat label="Members" value={team.length} />
            <Stat label="Present" value={present} />
            <Stat label="Tasks" value={totalTasks} />
            <Stat label="Completed" value={completedTasks} />
          </div>
        </div>
      </div>

      {/* Shift-wise team overview */}
      {shiftGroups.length > 1 && (
        <div>
          <h3 className="mb-3 flex items-center gap-2 font-display text-base font-bold">
            <Users className="size-4" /> Shift-wise Overview
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {shiftGroups.map(({ shift, members, totalTasks, completedTasks, pendingTasks }) => (
              <ShiftGroupCard
                key={shift.id}
                shift={shift}
                members={members}
                totalTasks={totalTasks}
                completedTasks={completedTasks}
                pendingTasks={pendingTasks}
              />
            ))}
          </div>
        </div>
      )}

      {/* All Team Members */}
      <div>
        <h3 className="mb-3 font-display text-base font-bold">
          Team Members · {team.length}
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {team.map((member) => {
            const stats = teamTaskStats.find((s) => s.member.id === member.id)!;
            const shift = getShift(member.shiftId);
            return (
              <Dialog key={member.id}>
                <DialogTrigger asChild>
                  <div className="cursor-pointer rounded-2xl border bg-card p-4 transition hover:shadow-luxe">
                    <div className="flex items-center gap-3">
                      <Avatar className="size-12">
                        <AvatarImage src={member.avatar} />
                        <AvatarFallback>{member.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="truncate font-bold">{member.name}</span>
                          {shift && (
                            <span className="shrink-0 text-muted-foreground">
                              {getShiftIcon(shift.type)}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span className="truncate">{member.id}</span>
                          {shift && (
                            <>
                              <span>·</span>
                              <span className="text-[10px]">{shift.name}</span>
                            </>
                          )}
                        </div>
                      </div>
                      <Badge
                        variant={
                          member.status === "active" ? "default"
                          : member.status === "on_leave" ? "secondary"
                          : "destructive"
                        }
                        className="text-[9px]"
                      >
                        {member.status === "active" ? "Active"
                        : member.status === "on_leave" ? "Leave"
                        : "Inactive"}
                      </Badge>
                    </div>

                    {/* Task stats row */}
                    <div className="mt-4 grid grid-cols-3 gap-2">
                      <div className="flex flex-col items-center rounded-lg bg-green-50/50 py-2 dark:bg-green-950/10">
                        <CheckCircle2 className="size-4 text-green-600" />
                        <span className="mt-0.5 text-sm font-bold text-green-600">
                          {stats.completed}
                        </span>
                        <span className="text-[9px] text-muted-foreground">Done</span>
                      </div>
                      <div className="flex flex-col items-center rounded-lg bg-amber-50/50 py-2 dark:bg-amber-950/10">
                        <Clock className="size-4 text-amber-600" />
                        <span className="mt-0.5 text-sm font-bold text-amber-600">
                          {stats.inProgress}
                        </span>
                        <span className="text-[9px] text-muted-foreground">Active</span>
                      </div>
                      <div className="flex flex-col items-center rounded-lg bg-red-50/50 py-2 dark:bg-red-950/10">
                        <ListTodo className="size-4 text-red-600" />
                        <span className="mt-0.5 text-sm font-bold text-red-600">
                          {stats.overdue}
                        </span>
                        <span className="text-[9px] text-muted-foreground">Overdue</span>
                      </div>
                    </div>

                    {/* Rate bar */}
                    <div className="mt-3">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="text-muted-foreground">Task completion</span>
                        <span className="font-bold">{member.taskCompletion}%</span>
                      </div>
                      <Progress value={member.taskCompletion} className="mt-1 h-1" />
                    </div>
                  </div>
                </DialogTrigger>
                <MemberDetailDialog member={member} tasks={stats.tasks} />
              </Dialog>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur">
      <div className="text-[10px] uppercase tracking-wider text-white/60">{label}</div>
      <div className="font-display text-lg font-bold">{value}</div>
    </div>
  );
}
