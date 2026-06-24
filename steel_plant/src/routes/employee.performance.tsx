import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";
import { PageHeader } from "@/components/erp/portal-shell";
import { getEmployee, monthlyTrend } from "@/lib/erp-data";
import { StatCard } from "@/components/erp/stat-card";
import { TrendingUp, CheckCircle2, UserCheck, Star } from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export const Route = createFileRoute("/employee/performance")({ component: PerfPage });

function PerfPage() {
  const { user } = useAuth();
  const e = getEmployee(user!.id)!;
  return (
    <div className="space-y-6 animate-fade-up">
      <PageHeader title="My Performance" subtitle="Composite score · ratings · growth" />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard
          label="Performance"
          value={e.performance}
          icon={<TrendingUp className="size-5" />}
          accent="orange"
        />
        <StatCard
          label="Attendance Score"
          value={`${e.attendance}%`}
          icon={<UserCheck className="size-5" />}
          accent="green"
        />
        <StatCard
          label="Task Completion"
          value={`${e.taskCompletion}%`}
          icon={<CheckCircle2 className="size-5" />}
          accent="navy"
        />
        <StatCard
          label="Admin Rating"
          value={`${(e.performance / 20).toFixed(1)} / 5`}
          icon={<Star className="size-5" />}
          accent="violet"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border bg-card p-5">
          <h3 className="font-display text-base font-bold">Performance Growth</h3>
          <p className="text-xs text-muted-foreground">12-month line</p>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={monthlyTrend} margin={{ left: -10, right: 8 }}>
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
              <Line
                type="monotone"
                dataKey="productivity"
                stroke="oklch(0.74 0.17 52)"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="rounded-2xl border bg-card p-5">
          <h3 className="font-display text-base font-bold">Monthly Attendance</h3>
          <p className="text-xs text-muted-foreground">Attendance % trend</p>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={monthlyTrend} margin={{ left: -10, right: 8 }}>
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
              <Bar dataKey="attendance" radius={[8, 8, 0, 0]} fill="oklch(0.45 0.13 258)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
