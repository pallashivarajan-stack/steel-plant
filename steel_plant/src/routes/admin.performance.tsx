import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/erp/portal-shell";
import { employees, departments, monthlyTrend, departmentPerformance } from "@/lib/erp-data";
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export const Route = createFileRoute("/admin/performance")({ component: PerfPage });

function PerfPage() {
  const top = [...employees].sort((a, b) => b.performance - a.performance).slice(0, 8);
  const radar = departmentPerformance.map(d => ({ subject: d.name, A: d.productivity, B: d.attendance }));

  return (
    <div className="space-y-6 animate-fade-up">
      <PageHeader title="Performance" subtitle="Rate productivity, quality, attendance and teamwork" />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border bg-card p-5">
          <h3 className="font-display text-base font-bold">Productivity Trend</h3>
          <p className="text-xs text-muted-foreground">12-month rolling</p>
          <div className="mt-4">
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={monthlyTrend} margin={{ left: -10, right: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="m" stroke="var(--color-muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12 }} />
                <Line type="monotone" dataKey="productivity" stroke="oklch(0.74 0.17 52)" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border bg-card p-5">
          <h3 className="font-display text-base font-bold">Department Radar</h3>
          <p className="text-xs text-muted-foreground">Productivity vs attendance</p>
          <div className="mt-4">
            <ResponsiveContainer width="100%" height={280}>
              <RadarChart data={radar}>
                <PolarGrid stroke="var(--color-border)" />
                <PolarAngleAxis dataKey="subject" fontSize={11} stroke="var(--color-muted-foreground)" />
                <PolarRadiusAxis fontSize={10} stroke="var(--color-muted-foreground)" />
                <Radar name="Productivity" dataKey="A" stroke="oklch(0.74 0.17 52)" fill="oklch(0.74 0.17 52)" fillOpacity={0.4} />
                <Radar name="Attendance" dataKey="B" stroke="oklch(0.45 0.13 258)" fill="oklch(0.45 0.13 258)" fillOpacity={0.3} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border bg-card p-5">
        <h3 className="font-display text-base font-bold">Top Performers</h3>
        <p className="text-xs text-muted-foreground">Ranked by composite score</p>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {top.map((e, i) => {
            const d = departments.find(x => x.id === e.departmentId);
            return (
              <div key={e.id} className="flex items-center gap-3 rounded-xl border bg-secondary/30 p-3 transition hover:shadow-sm">
                <span className="grid size-9 shrink-0 place-items-center rounded-full gradient-accent font-display text-sm font-bold text-[oklch(0.16_0.04_255)]">{i + 1}</span>
                <Avatar className="size-10"><AvatarImage src={e.avatar} /><AvatarFallback>{e.name[0]}</AvatarFallback></Avatar>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold">{e.name}</div>
                  <div className="truncate text-xs text-muted-foreground">{d?.name}</div>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center text-[10px] uppercase tracking-wider text-muted-foreground">
                  <Metric label="Perf" value={e.performance} />
                  <Metric label="Att" value={e.attendance} />
                  <Metric label="Task" value={e.taskCompletion} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return <div><div className="font-display text-sm font-bold text-foreground">{value}</div><div>{label}</div></div>;
}
