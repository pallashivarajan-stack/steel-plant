import { createFileRoute } from "@tanstack/react-router";
import { useMemo } from "react";
import { PageHeader } from "@/components/erp/portal-shell";
import { useData } from "@/lib/data-context";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Plus, Calendar, Clock, Sunrise, Sun, Sunset, Moon } from "lucide-react";

const SHIFT_ICONS: Record<string, React.ReactNode> = {
  s1: <Sunrise className="size-4" />, s2: <Sun className="size-4" />,
  s3: <Sunset className="size-4" />, s4: <Moon className="size-4" />,
};

const STATUS_STYLES: Record<string, { label: string; bg: string }> = {
  upcoming: { label: "Upcoming", bg: "bg-[oklch(0.62_0.18_258)]" },
  in_progress: { label: "In Progress", bg: "bg-[oklch(0.74_0.17_52)]" },
  under_review: { label: "Review", bg: "bg-[oklch(0.62_0.18_295)]" },
  completed: { label: "Done", bg: "bg-[oklch(0.55_0.14_152)]" },
  overdue: { label: "Overdue", bg: "bg-[oklch(0.6_0.22_25)]" },
  reassigned: { label: "Reassign", bg: "bg-[oklch(0.65_0.12_260)]" },
};

export const Route = createFileRoute("/admin/tasks")({ component: TasksPage });

function TasksPage() {
  const { tasks, employees, departments, shifts, roles } = useData();

  const grouped = useMemo(() => {
    const map = new Map<string, Map<string, typeof tasks>>();
    shifts.forEach(s => {
      const deptMap = new Map<string, typeof tasks>();
      tasks.filter(t => t.shiftId === s.id).forEach(t => {
        if (!deptMap.has(t.departmentId)) deptMap.set(t.departmentId, []);
        deptMap.get(t.departmentId)!.push(t);
      });
      if (deptMap.size) map.set(s.id, deptMap);
    });
    return map;
  }, [tasks, shifts]);

  return (
    <div className="space-y-6 animate-fade-up">
      <PageHeader title="Task Management" subtitle="Shift-wise · department-wise · live status"
        action={<Button className="rounded-xl gradient-accent text-[oklch(0.16_0.04_255)] font-bold shadow-luxe"><Plus className="mr-1.5 size-4" /> New Task</Button>} />

      {shifts.map(s => {
        const deptMap = grouped.get(s.id);
        if (!deptMap) return null;
        return (
          <section key={s.id} className="rounded-2xl border bg-card overflow-hidden">
            <div className="gradient-navy flex items-center gap-3 px-5 py-4">
              <div className="grid size-9 place-items-center rounded-lg bg-white/15 backdrop-blur">{SHIFT_ICONS[s.id]}</div>
              <div>
                <h2 className="font-display text-lg font-bold text-white">{s.name} · {s.start} – {s.end}</h2>
                <p className="text-xs text-white/70">{deptMap.size} departments · {[...deptMap.values()].reduce((a, t) => a + t.length, 0)} tasks</p>
              </div>
            </div>
            <div className="divide-y">
              {[...deptMap.entries()].map(([deptId, deptTasks]) => {
                const dept = departments.find(d => d.id === deptId);
                const sorted = [...deptTasks].sort((a, b) => {
                  const order = ["overdue", "in_progress", "upcoming", "under_review", "reassigned", "completed"];
                  return order.indexOf(a.status) - order.indexOf(b.status);
                });
                return (
                  <div key={deptId} className="px-5 py-4">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="size-2.5 rounded-full" style={{ background: dept?.color || "oklch(0.5 0 0)" }} />
                      <h3 className="font-display text-sm font-bold">{dept?.name || deptId}</h3>
                      <span className="text-xs text-muted-foreground">· {deptTasks.length} tasks</span>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead className="text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                          <tr>
                            <th className="pr-4 py-2">Task</th>
                            <th className="px-4 py-2">Assignee</th>
                            <th className="px-4 py-2">Status</th>
                            <th className="px-4 py-2">Priority</th>
                            <th className="px-4 py-2">Due</th>
                            <th className="px-4 py-2 text-right">Est.</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y">
                          {sorted.map(t => {
                            const e = employees.find(x => x.id === t.assigneeId);
                            const role = e ? roles.find(r => r.id === e.roleId) : null;
                            return (
                              <tr key={t.id} className="transition hover:bg-secondary/40">
                                <td className="pr-4 py-2.5">
                                  <div>
                                    <span className="font-semibold text-sm">{t.title}</span>
                                    <span className="block text-[10px] font-mono text-muted-foreground">{t.id}</span>
                                  </div>
                                </td>
                                <td className="px-4 py-2.5">
                                  {e && (
                                    <div className="flex items-center gap-2">
                                      <Avatar className="size-7"><AvatarImage src={e.avatar} /><AvatarFallback>{e.name[0]}</AvatarFallback></Avatar>
                                      <div>
                                        <p className="text-xs font-semibold">{e.name}</p>
                                        <p className="text-[10px] text-muted-foreground">{role?.name || "—"}</p>
                                      </div>
                                    </div>
                                  )}
                                </td>
                                <td className="px-4 py-2.5">
                                  <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold text-white ${STATUS_STYLES[t.status]?.bg || "bg-secondary"}`}>
                                    {STATUS_STYLES[t.status]?.label || t.status}
                                  </span>
                                </td>
                                <td className="px-4 py-2.5">
                                  <PriorityDot p={t.priority} />
                                </td>
                                <td className="px-4 py-2.5">
                                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                    <Calendar className="size-3" />
                                    {new Date(t.dueDate).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                                  </div>
                                </td>
                                <td className="px-4 py-2.5 text-right">
                                  <span className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
                                    <Clock className="size-3" /> {t.estHours}h
                                  </span>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}

function PriorityDot({ p }: { p: "low" | "medium" | "high" | "critical" }) {
  const map = { low: "bg-muted-foreground", medium: "bg-[oklch(0.7_0.14_220)]", high: "bg-[oklch(0.78_0.17_55)]", critical: "bg-destructive" } as const;
  return <Badge variant="outline" className="border-0 bg-transparent p-0"><span className={`size-2 rounded-full ${map[p]}`} /></Badge>;
}
