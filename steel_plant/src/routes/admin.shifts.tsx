import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { PageHeader } from "@/components/erp/portal-shell";
import { useData } from "@/lib/data-context";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Plus, Sunrise, Sun, Sunset, Moon, Clock, Users, Building2 } from "lucide-react";

const ICONS: Record<string, React.ReactNode> = {
  s1: <Sunrise className="size-5" />, s2: <Sun className="size-5" />,
  s3: <Sunset className="size-5" />, s4: <Moon className="size-5" />,
};

const ICON_COLORS: Record<string, string> = {
  s1: "bg-amber-500/15 text-amber-500",
  s2: "bg-orange-500/15 text-orange-500",
  s3: "bg-indigo-500/15 text-indigo-500",
  s4: "bg-slate-500/15 text-slate-500",
};

const PRIORITIES = ["low", "medium", "high", "critical"] as const;

export const Route = createFileRoute("/admin/shifts")({ component: ShiftsPage });

function ShiftsPage() {
  const { shifts, employees, roles, departments, getEmployeesByShift, getTasksByEmployee, addTask } = useData();
  const [showDetail, setShowDetail] = useState<string | null>(null);
  const [assigning, setAssigning] = useState<{ empId: string; deptId: string } | null>(null);
  const [taskTitle, setTaskTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high" | "critical">("medium");

  const detailShift = showDetail ? shifts.find(s => s.id === showDetail) : null;
  const detailEmployees = useMemo(() => showDetail ? getEmployeesByShift(showDetail) : [], [showDetail, employees]);

  const grouped = useMemo(() => {
    if (!detailEmployees.length) return [];
    const map = new Map<string, typeof detailEmployees>();
    detailEmployees.forEach(emp => {
      const deptId = emp.departmentId;
      if (!map.has(deptId)) map.set(deptId, []);
      map.get(deptId)!.push(emp);
    });
    return Array.from(map.entries()).sort();
  }, [detailEmployees]);

  function openAssign(empId: string, deptId: string) {
    setAssigning({ empId, deptId });
    setTaskTitle("");
    setDueDate("");
    setPriority("medium");
  }

  function handleAssign() {
    if (!assigning || !taskTitle || !dueDate || !detailShift) return;
    addTask({
      title: taskTitle,
      description: "",
      priority,
      departmentId: assigning.deptId,
      assigneeId: assigning.empId,
      shiftId: detailShift.id,
      dueDate,
      estHours: 4,
      status: "upcoming",
    });
    setAssigning(null);
    setTaskTitle("");
    setDueDate("");
  }

  return (
    <div className="space-y-6 animate-fade-up">
      <PageHeader title="Shifts" subtitle="24/7 coverage across four shift bands"
        action={<Button className="rounded-xl gradient-accent text-[oklch(0.16_0.04_255)] font-bold shadow-luxe"><Plus className="mr-1.5 size-4" /> New Shift</Button>} />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {shifts.map(s => {
          const emps = employees.filter(e => e.shiftId === s.id);
          const productivity = 78 + (emps.length % 18);
          return (
            <div key={s.id} className="overflow-hidden rounded-2xl border bg-card transition hover:shadow-luxe">
              <div className="gradient-navy p-5 text-white cursor-pointer" onClick={() => setShowDetail(s.id)}>
                <div className="flex items-center justify-between">
                  <div className="grid size-11 place-items-center rounded-xl bg-white/15 backdrop-blur">{ICONS[s.id]}</div>
                  <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">{s.type}</span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold">{s.name}</h3>
                <p className="text-sm text-white/70">{s.start} – {s.end}</p>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Assigned</span>
                  <span className="font-semibold">{emps.length} people</span>
                </div>
                <div className="mt-3 flex -space-x-2">
                  {emps.slice(0, 6).map(e => (
                    <Avatar key={e.id} className="size-7 border-2 border-card"><AvatarImage src={e.avatar} /><AvatarFallback>{e.name[0]}</AvatarFallback></Avatar>
                  ))}
                  {emps.length > 6 && <span className="grid size-7 place-items-center rounded-full border-2 border-card bg-secondary text-[10px] font-bold">+{emps.length - 6}</span>}
                </div>
                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Productivity</span>
                  <span className="font-display text-base font-bold">{productivity}%</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary">
                  <div className="h-full rounded-full gradient-accent" style={{ width: `${productivity}%` }} />
                </div>
                <Button size="sm" className="mt-4 w-full rounded-xl" onClick={() => setShowDetail(s.id)}>
                  <Plus className="mr-1 size-3.5" /> Assign Tasks
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      <Dialog open={!!showDetail} onOpenChange={o => { if (!o) { setShowDetail(null); setAssigning(null); } }}>
        <DialogContent className="sm:max-w-5xl max-h-[90vh] overflow-y-auto">
          {detailShift && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3">
                  <div className={`grid size-11 place-items-center rounded-xl ${ICON_COLORS[showDetail!] || "bg-primary/10 text-primary"}`}>
                    {ICONS[showDetail!] || <Clock className="size-5" />}
                  </div>
                  <div>
                    <DialogTitle className="text-xl">{detailShift.name}</DialogTitle>
                    <p className="text-sm text-muted-foreground">{detailShift.start} – {detailShift.end} · {detailShift.type} · {detailEmployees.length} employees</p>
                  </div>
                </div>
              </DialogHeader>

              <div className="grid grid-cols-3 gap-3">
                <Card className="p-3">
                  <div className="text-xs text-muted-foreground">Start / End</div>
                  <div className="flex items-center gap-2 mt-1">
                    <Clock className="size-4 text-primary" />
                    <span className="text-xl font-bold">{detailShift.start} – {detailShift.end}</span>
                  </div>
                </Card>
                <Card className="p-3">
                  <div className="text-xs text-muted-foreground">Employees</div>
                  <div className="flex items-center gap-2 mt-1">
                    <Users className="size-4 text-blue-500" />
                    <span className="text-xl font-bold text-blue-500">{detailEmployees.length}</span>
                  </div>
                </Card>
                <Card className="p-3">
                  <div className="text-xs text-muted-foreground">Departments</div>
                  <div className="flex items-center gap-2 mt-1">
                    <Building2 className="size-4 text-purple-500" />
                    <span className="text-xl font-bold text-purple-500">{grouped.length}</span>
                  </div>
                </Card>
              </div>

              {grouped.map(([deptId, emps]) => {
    const dept = departments.find(d => d.id === deptId);
    const showEmps = emps.slice(0, 4);
    const extra = emps.length - 4;
    return (
      <div key={deptId}>
        <div className="flex items-center gap-2 mb-3">
          <div className="size-2.5 rounded-full" style={{ background: dept?.color || "oklch(0.5 0 0)" }} />
          <h2 className="font-display text-base font-bold">{dept?.name || deptId}</h2>
          <span className="text-xs text-muted-foreground">· {emps.length} employees</span>
        </div>
        <div className="overflow-hidden rounded-2xl border bg-card">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-secondary/60 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-4 py-3">Employee Name</th>
                  <th className="px-4 py-3">Employee ID</th>
                  <th className="px-4 py-3">Designation</th>
                  <th className="px-4 py-3">Assigned Tasks</th>
                  <th className="px-4 py-3 w-24">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {showEmps.map(emp => {
                  const role = roles.find(r => r.id === emp.roleId);
                  const empTasks = getTasksByEmployee(emp.id);
                  const isAssigning = assigning?.empId === emp.id;
                  return (
                    <tr key={emp.id} className="transition hover:bg-secondary/40">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <Avatar className="size-8"><AvatarImage src={emp.avatar} /><AvatarFallback>{emp.name[0]}</AvatarFallback></Avatar>
                          <span className="font-semibold">{emp.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs font-mono text-muted-foreground">{emp.id}</td>
                      <td className="px-4 py-3 text-sm">{role?.name || "—"}</td>
                      <td className="px-4 py-3">
                        {empTasks.length > 0 ? (
                          <div className="flex flex-wrap gap-1">
                            {empTasks.slice(0, 3).map(t => (
                              <span key={t.id} className="truncate max-w-[160px] rounded-md bg-secondary/60 px-2 py-0.5 text-[11px] text-muted-foreground">{t.title}</span>
                            ))}
                            {empTasks.length > 3 && <span className="text-[10px] text-muted-foreground">+{empTasks.length - 3} more</span>}
                          </div>
                        ) : (
                          <span className="text-xs text-muted-foreground">—</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        {isAssigning ? (
                          <div className="flex flex-col gap-1.5 min-w-[220px]">
                            <Input placeholder="Task title" value={taskTitle} onChange={e => setTaskTitle(e.target.value)} className="h-7 text-xs" />
                            <div className="flex gap-1">
                              <Input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} className="h-7 text-xs flex-1" />
                              <select value={priority} onChange={e => setPriority(e.target.value as any)} className="h-7 rounded-md border bg-transparent text-xs px-1">
                                {PRIORITIES.map(p => <option key={p} value={p}>{p[0].toUpperCase() + p.slice(1)}</option>)}
                              </select>
                            </div>
                            <div className="flex gap-1">
                              <Button size="sm" className="h-6 text-[10px] flex-1 rounded-md" disabled={!taskTitle || !dueDate} onClick={handleAssign}>Assign</Button>
                              <Button size="sm" variant="ghost" className="h-6 text-[10px] rounded-md" onClick={() => setAssigning(null)}>x</Button>
                            </div>
                          </div>
                        ) : (
                          <Button size="sm" variant="outline" className="h-7 text-[10px] rounded-lg" onClick={() => openAssign(emp.id, deptId)}>
                            <Plus className="mr-0.5 size-3" /> Add Task
                          </Button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
        {extra > 0 && <p className="mt-2 text-center text-xs text-muted-foreground">+ {extra} more employee{extra > 1 ? "s" : ""} in this department</p>}
      </div>
    );
  })}
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
