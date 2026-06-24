import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/erp/portal-shell";
import { StatCard } from "@/components/erp/stat-card";
import {
  Users, Building2, Briefcase, Clock, CheckCircle2, AlertTriangle,
  TimerReset, ClipboardList, UserCheck, UserX, PlaneTakeoff, ListChecks,
} from "lucide-react";
import {
  stats, monthlyTrend, departmentPerformance, activities, tasks, employees, departments,
} from "@/lib/erp-data";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  BarChart, Bar, PieChart, Pie, Cell, Legend,
} from "recharts";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/admin/")({
  component: AdminDashboard,
});

function AdminDashboard() {
  const upcomingDeadlines = [...tasks]
    .filter(t => t.status !== "completed")
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 5);

  const taskMix = [
    { name: "Completed", value: stats.completed, color: "oklch(0.68 0.16 152)" },
    { name: "In Progress", value: stats.inProgress, color: "oklch(0.74 0.17 52)" },
    { name: "Overdue", value: stats.overdue, color: "oklch(0.6 0.22 25)" },
    { name: "Upcoming", value: stats.totalTasks - stats.completed - stats.inProgress - stats.overdue, color: "oklch(0.62 0.18 258)" },
  ];

  return (
    <div className="space-y-6 animate-fade-up">
      <PageHeader
        title="Workforce Command Center"
        subtitle={`Operational overview · ${new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric", year: "numeric" })}`}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" className="rounded-xl">Export</Button>
            <Button className="rounded-xl gradient-accent text-[oklch(0.16_0.04_255)] font-bold shadow-luxe hover:opacity-95">+ New Task</Button>
          </div>
        }
      />

      {/* Stat row */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
        <StatCard label="Total Employees" value={stats.totalEmployees} delta="+3 this month" icon={<Users className="size-5" />} accent="navy" />
        <StatCard label="Departments" value={stats.totalDepartments} delta="6 active" trend="flat" icon={<Building2 className="size-5" />} accent="violet" />
        <StatCard label="Roles" value={stats.totalRoles} delta="all staffed" trend="flat" icon={<Briefcase className="size-5" />} accent="sky" />
        <StatCard label="Active Shifts" value={stats.activeShifts} delta="24h coverage" trend="flat" icon={<Clock className="size-5" />} accent="orange" />
        <StatCard label="Present Today" value={stats.presentToday} delta={`${Math.round((stats.presentToday / stats.totalEmployees) * 100)}% attendance`} icon={<UserCheck className="size-5" />} accent="green" />
        <StatCard label="Absent" value={stats.absentToday} delta="-2 vs yesterday" icon={<UserX className="size-5" />} accent="orange" trend="down" />
        <StatCard label="On Leave" value={stats.onLeave} delta="approved" trend="flat" icon={<PlaneTakeoff className="size-5" />} accent="violet" />
        <StatCard label="Total Tasks" value={stats.totalTasks} delta={`${stats.inProgress} in progress`} icon={<ClipboardList className="size-5" />} accent="navy" />
      </div>

      {/* Task summary row */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <StatCard label="In Progress" value={stats.inProgress} icon={<TimerReset className="size-5" />} accent="orange" />
        <StatCard label="Completed" value={stats.completed} icon={<CheckCircle2 className="size-5" />} accent="green" />
        <StatCard label="Overdue" value={stats.overdue} icon={<AlertTriangle className="size-5" />} accent="orange" trend="down" />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <ChartCard title="Productivity & Attendance" subtitle="Monthly trend across the workforce" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={monthlyTrend} margin={{ left: -10, right: 8, top: 8 }}>
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.74 0.17 52)" stopOpacity={0.7} />
                  <stop offset="100%" stopColor="oklch(0.74 0.17 52)" stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.45 0.13 258)" stopOpacity={0.55} />
                  <stop offset="100%" stopColor="oklch(0.45 0.13 258)" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="m" stroke="var(--color-muted-foreground)" fontSize={12} />
              <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
              <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12 }} />
              <Area type="monotone" dataKey="productivity" stroke="oklch(0.74 0.17 52)" strokeWidth={2.5} fill="url(#g1)" />
              <Area type="monotone" dataKey="attendance" stroke="oklch(0.45 0.13 258)" strokeWidth={2.5} fill="url(#g2)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Task Distribution" subtitle="Across all departments">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={taskMix} dataKey="value" innerRadius={62} outerRadius={96} paddingAngle={3} stroke="none">
                {taskMix.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Pie>
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <ChartCard title="Department Performance" subtitle="Productivity vs attendance" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={departmentPerformance} margin={{ left: -10, right: 8, top: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="name" stroke="var(--color-muted-foreground)" fontSize={12} />
              <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
              <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12 }} />
              <Bar dataKey="productivity" radius={[8,8,0,0]} fill="oklch(0.74 0.17 52)" />
              <Bar dataKey="attendance" radius={[8,8,0,0]} fill="oklch(0.45 0.13 258)" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <div className="rounded-2xl border bg-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-display text-base font-bold">Recent Activity</h3>
              <p className="text-xs text-muted-foreground">Live feed</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-[oklch(0.5_0.14_152)]">
              <span className="size-1.5 rounded-full bg-[oklch(0.55_0.14_152)]" /> Live
            </span>
          </div>
          <ul className="space-y-3">
            {activities.map(a => (
              <li key={a.id} className="flex items-start gap-3 rounded-xl p-2 transition hover:bg-secondary/60">
                <Avatar className="size-9"><AvatarFallback className="bg-secondary text-xs font-semibold">{a.who.split(" ").map(p => p[0]).join("").slice(0,2)}</AvatarFallback></Avatar>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm"><span className="font-semibold">{a.who}</span> {a.action} <span className="font-medium text-accent">{a.target}</span></p>
                  <p className="text-xs text-muted-foreground">{a.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Deadlines + Top performers */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border bg-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-display text-base font-bold">Upcoming Deadlines</h3>
              <p className="text-xs text-muted-foreground">Next 7 days</p>
            </div>
            <ListChecks className="size-5 text-muted-foreground" />
          </div>
          <ul className="space-y-2">
            {upcomingDeadlines.map(t => {
              const e = employees.find(x => x.id === t.assigneeId);
              const d = departments.find(x => x.id === t.departmentId);
              return (
                <li key={t.id} className="flex items-center gap-3 rounded-xl border p-3 transition hover:shadow-sm">
                  <div className="grid size-10 shrink-0 place-items-center rounded-lg gradient-navy text-white font-bold text-xs">
                    {new Date(t.dueDate).getDate()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold">{t.title}</div>
                    <div className="truncate text-xs text-muted-foreground">{d?.name} · {e?.name}</div>
                  </div>
                  <PriorityBadge priority={t.priority} />
                </li>
              );
            })}
          </ul>
        </div>

        <div className="rounded-2xl border bg-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-display text-base font-bold">Top Performers</h3>
              <p className="text-xs text-muted-foreground">Highest performance scores this month</p>
            </div>
          </div>
          <ul className="space-y-3">
            {[...employees].sort((a,b) => b.performance - a.performance).slice(0,5).map((e, i) => (
              <li key={e.id} className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-secondary/60">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-secondary text-xs font-bold">{i + 1}</span>
                <Avatar className="size-10"><AvatarImage src={e.avatar} /><AvatarFallback>{e.name[0]}</AvatarFallback></Avatar>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold">{e.name}</div>
                  <div className="truncate text-xs text-muted-foreground">{departments.find(d => d.id === e.departmentId)?.name}</div>
                </div>
                <div className="text-right">
                  <div className="font-display text-base font-bold">{e.performance}</div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">score</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function ChartCard({ title, subtitle, children, className }: { title: string; subtitle?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border bg-card p-5 ${className ?? ""}`}>
      <div className="mb-4">
        <h3 className="font-display text-base font-bold">{title}</h3>
        {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

function PriorityBadge({ priority }: { priority: "low" | "medium" | "high" | "critical" }) {
  const map = {
    low: "bg-secondary text-muted-foreground",
    medium: "bg-[oklch(0.7_0.14_220)]/15 text-[oklch(0.45_0.14_230)] dark:text-[oklch(0.78_0.14_220)]",
    high: "bg-[oklch(0.78_0.17_55)]/15 text-[oklch(0.55_0.17_45)] dark:text-[oklch(0.82_0.16_60)]",
    critical: "bg-destructive/15 text-destructive",
  } as const;
  return <Badge variant="outline" className={`border-0 ${map[priority]} text-[10px] font-bold uppercase tracking-wider`}>{priority}</Badge>;
}
