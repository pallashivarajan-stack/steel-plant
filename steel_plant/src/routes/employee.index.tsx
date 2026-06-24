import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";
import { PageHeader } from "@/components/erp/portal-shell";
import {
  getEmployee,
  getDepartment,
  getRole,
  getShift,
  tasks,
  attendanceForEmployee,
  monthlyTrend,
} from "@/lib/erp-data";
import { StatCard } from "@/components/erp/stat-card";
import { CheckCircle2, Clock, ListTodo, TrendingUp, Trophy } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export const Route = createFileRoute("/employee/")({ component: EmployeeDashboard });

function EmployeeDashboard() {
  const { user } = useAuth();
  const e = getEmployee(user!.id)!;
  const myTasks = tasks.filter((t) => t.assigneeId === e.id);
  const upcoming = myTasks.filter((t) => t.status === "upcoming").length;
  const inProgress = myTasks.filter((t) => t.status === "in_progress").length;
  const completed = myTasks.filter((t) => t.status === "completed").length;
  const att = attendanceForEmployee(e.id);
  const presentDays = att.filter((a) => a.status === "present").length;

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Welcome card */}
      <div className="relative overflow-hidden rounded-3xl gradient-navy p-6 text-white shadow-luxe sm:p-8">
        <div className="absolute -right-20 -top-20 size-72 rounded-full bg-[oklch(0.78_0.17_55)]/30 blur-3xl" />
        <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="flex items-center gap-4">
            <Avatar className="size-16 ring-4 ring-white/15">
              <AvatarImage src={e.avatar} />
              <AvatarFallback>{e.name[0]}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-[0.25em] text-white/60">Welcome back</p>
              <h1 className="mt-1 truncate font-display text-2xl font-bold tracking-tight sm:text-3xl">
                {e.name}
              </h1>
              <p className="text-sm text-white/70">
                {getRole(e.roleId)?.name} · {getDepartment(e.departmentId)?.name} ·{" "}
                {getShift(e.shiftId)?.name}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center">
            <MiniStat label="Employee ID" value={e.id} />
            <MiniStat label="Performance" value={`${e.performance}`} />
            <MiniStat label="Attendance" value={`${e.attendance}%`} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
        <StatCard
          label="Upcoming"
          value={upcoming}
          icon={<ListTodo className="size-5" />}
          accent="sky"
        />
        <StatCard
          label="In Progress"
          value={inProgress}
          icon={<Clock className="size-5" />}
          accent="orange"
        />
        <StatCard
          label="Completed"
          value={completed}
          icon={<CheckCircle2 className="size-5" />}
          accent="green"
        />
        <StatCard
          label="Attendance"
          value={`${e.attendance}%`}
          icon={<TrendingUp className="size-5" />}
          accent="navy"
        />
        <StatCard
          label="Present Days"
          value={presentDays}
          icon={<Trophy className="size-5" />}
          accent="violet"
        />
        <StatCard
          label="Rating"
          value={Math.round(e.performance / 20)}
          delta="of 5"
          trend="flat"
          icon={<Trophy className="size-5" />}
          accent="orange"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border bg-card p-5 lg:col-span-2">
          <h3 className="font-display text-base font-bold">My Performance Trend</h3>
          <p className="text-xs text-muted-foreground">Monthly composite score</p>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={monthlyTrend} margin={{ left: -10, right: 8, top: 8 }}>
              <defs>
                <linearGradient id="ep" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.74 0.17 52)" stopOpacity={0.7} />
                  <stop offset="100%" stopColor="oklch(0.74 0.17 52)" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="m" stroke="var(--color-muted-foreground)" fontSize={12} />
              <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
              <Tooltip
                contentStyle={{
                  background: "var(--color-card)",
                  border: "1px solid var(--color-border)",
                  borderRadius: 12,
                }}
              />
              <Area
                type="monotone"
                dataKey="productivity"
                stroke="oklch(0.74 0.17 52)"
                strokeWidth={2.5}
                fill="url(#ep)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="rounded-2xl border bg-card p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold">My Tasks</h3>
            <Button variant="link" className="text-accent">
              View all
            </Button>
          </div>
          <ul className="mt-3 space-y-2">
            {myTasks.slice(0, 5).map((t) => (
              <li key={t.id} className="rounded-xl border p-3 transition hover:bg-secondary/40">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-semibold">{t.title}</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    {t.status.replace("_", " ")}
                  </span>
                </div>
                <div className="mt-2 h-1 overflow-hidden rounded-full bg-secondary">
                  <div
                    className="h-full rounded-full gradient-accent"
                    style={{ width: `${t.progress}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur">
      <div className="text-[10px] uppercase tracking-wider text-white/60">{label}</div>
      <div className="font-display text-base font-bold">{value}</div>
    </div>
  );
}
