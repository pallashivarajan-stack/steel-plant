import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { PageHeader } from "@/components/erp/portal-shell";
import { useData } from "@/lib/data-context";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Plus, Building2, TrendingUp, Trash2, ArrowLeft, Users, Clock } from "lucide-react";

export const Route = createFileRoute("/admin/departments")({ component: DepartmentsPage });

function DepartmentsPage() {
  const { departments, employees, roles, shifts, addDepartment, removeDepartment, getEmployeesByDepartment, getTasksByDepartment } = useData();
  const [showNew, setShowNew] = useState(false);
  const [showDetail, setShowDetail] = useState<string | null>(null);
  const [deptName, setDeptName] = useState("");
  const [deptHead, setDeptHead] = useState("");

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!deptName.trim() || !deptHead.trim()) return;
    addDepartment({ name: deptName.trim(), head: deptHead.trim() });
    setDeptName("");
    setDeptHead("");
    setShowNew(false);
  };

  const detailDept = showDetail ? departments.find(d => d.id === showDetail) : null;
  const detailEmployees = useMemo(() => showDetail ? getEmployeesByDepartment(showDetail) : [], [showDetail, employees]);
  const detailTasks = useMemo(() => showDetail ? getTasksByDepartment(showDetail) : [], [showDetail, employees]);
  const detailPresent = detailEmployees.filter(e => e.status === "active").length;
  const detailAbsent = detailEmployees.filter(e => e.status === "on_leave" || e.status === "inactive").length;

  return (
    <div className="space-y-6 animate-fade-up">
      <PageHeader
        title="Departments"
        subtitle="Organize your workforce by function and accountability"
        action={<Button className="rounded-xl gradient-accent text-[oklch(0.16_0.04_255)] font-bold shadow-luxe" onClick={() => setShowNew(true)}><Plus className="mr-1.5 size-4" /> New Department</Button>}
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {departments.map((d) => {
          const emps = getEmployeesByDepartment(d.id);
          const present = emps.filter(e => e.status === "active").length;
          const absent = emps.filter(e => e.status === "on_leave" || e.status === "inactive").length;
          const productivity = emps.length ? Math.round(emps.reduce((s, e) => s + e.performance, 0) / emps.length) : 75;
          return (
            <div key={d.id} className="group relative overflow-hidden rounded-2xl border bg-card p-6 transition hover:shadow-luxe cursor-pointer" onClick={() => setShowDetail(d.id)}>
              <div className="absolute -right-12 -top-12 size-40 rounded-full opacity-20 blur-2xl transition group-hover:opacity-40" style={{ background: d.color }} />
              <div className="relative flex items-start justify-between" onClick={e => e.stopPropagation()}>
                <div className="grid size-12 place-items-center rounded-xl text-white shadow-md" style={{ background: d.color }}>
                  <Building2 className="size-5" />
                </div>
                <Button size="icon" variant="ghost" onClick={e => { e.preventDefault(); e.stopPropagation(); if (window.confirm(`Delete department "${d.name}"?`)) removeDepartment(d.id); }}>
                  <Trash2 className="size-4 text-muted-foreground hover:text-destructive" />
                </Button>
              </div>
              <div>
                <h3 className="relative mt-5 font-display text-xl font-bold tracking-tight">{d.name}</h3>
                <p className="relative text-xs text-muted-foreground">Led by {d.head}</p>
                <div className="relative mt-4 grid grid-cols-3 gap-3 text-center">
                  <Stat label="Members" value={emps.length} />
                  <Stat label="Present" value={present} />
                  <Stat label="Absent" value={absent} />
                </div>
                <div className="relative mt-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Productivity</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[oklch(0.55_0.14_152)]"><TrendingUp className="size-3" /> {productivity}%</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary">
                    <div className="h-full rounded-full gradient-accent" style={{ width: `${productivity}%` }} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Dialog open={showNew} onOpenChange={o => { if (!o) setShowNew(false); }}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader><DialogTitle>New Department</DialogTitle></DialogHeader>
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="space-y-2">
              <Label>Department Name</Label>
              <Input value={deptName} onChange={e => setDeptName(e.target.value)} placeholder="e.g. Safety & Compliance" required />
            </div>
            <div className="space-y-2">
              <Label>Department Head</Label>
              <Input value={deptHead} onChange={e => setDeptHead(e.target.value)} placeholder="e.g. Dr. Rajesh Kumar" required />
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <Button type="button" variant="outline" onClick={() => setShowNew(false)}>Cancel</Button>
              <Button type="submit" className="gradient-accent font-bold text-[oklch(0.16_0.04_255)]">Create Department</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={!!showDetail} onOpenChange={o => { if (!o) setShowDetail(null); }}>
        <DialogContent className="sm:max-w-5xl max-h-[90vh] overflow-y-auto">
          {detailDept && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3">
                  <div className="grid size-10 place-items-center rounded-lg text-white shadow-md" style={{ background: detailDept.color }}>
                    <Building2 className="size-5" />
                  </div>
                  <div>
                    <DialogTitle className="text-xl">{detailDept.name}</DialogTitle>
                    <p className="text-sm text-muted-foreground">Head: {detailDept.head} · {detailEmployees.length} employees</p>
                  </div>
                </div>
              </DialogHeader>

              <div className="grid grid-cols-3 gap-3">
                <Card className="p-3">
                  <div className="text-xs text-muted-foreground">Total Employees</div>
                  <div className="flex items-center gap-2 mt-1">
                    <Users className="size-4 text-primary" />
                    <span className="text-2xl font-bold">{detailEmployees.length}</span>
                  </div>
                </Card>
                <Card className="p-3">
                  <div className="text-xs text-muted-foreground">Present Employees</div>
                  <div className="flex items-center gap-2 mt-1">
                    <Users className="size-4 text-green-500" />
                    <span className="text-2xl font-bold text-green-500">{detailPresent}</span>
                  </div>
                </Card>
                <Card className="p-3">
                  <div className="text-xs text-muted-foreground">Absent Employees</div>
                  <div className="flex items-center gap-2 mt-1">
                    <Users className="size-4 text-red-400" />
                    <span className="text-2xl font-bold text-red-400">{detailAbsent}</span>
                  </div>
                </Card>
              </div>

              <div className="overflow-hidden rounded-2xl border bg-card">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-secondary/60 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      <tr>
                        <th className="px-4 py-3">Employee Name</th>
                        <th className="px-4 py-3">Employee ID</th>
                        <th className="px-4 py-3">Designation</th>
                        <th className="px-4 py-3">Current Shift</th>
                        <th className="px-4 py-3">Assigned Tasks</th>
                        <th className="px-4 py-3">Task Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {detailEmployees.map(emp => {
                        const role = roles.find(r => r.id === emp.roleId);
                        const shift = shifts.find(s => s.id === emp.shiftId);
                        const empTasks = detailTasks.filter(t => t.assigneeId === emp.id);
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
                              <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                                shift?.id === "s1" ? "bg-green-500/10 text-green-500" :
                                shift?.id === "s2" ? "bg-blue-500/10 text-blue-500" :
                                "bg-purple-500/10 text-purple-500"
                              }`}>
                                <Clock className="size-3" />
                                {shift?.name || "—"}
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex flex-col gap-1">
                                {empTasks.length > 0 ? (
                                  empTasks.map(t => (
                                    <span key={t.id} className="truncate max-w-[200px] rounded-md bg-secondary/60 px-2 py-0.5 text-[11px] text-muted-foreground">{t.title}</span>
                                  ))
                                ) : (
                                  <span className="text-xs text-muted-foreground">—</span>
                                )}
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex flex-col gap-1">
                                {empTasks.length > 0 ? (
                                  empTasks.map(t => {
                                    const styles: Record<string, string> = {
                                      upcoming: "bg-yellow-500/10 text-yellow-500",
                                      in_progress: "bg-blue-500/10 text-blue-500",
                                      under_review: "bg-purple-500/10 text-purple-500",
                                      completed: "bg-green-500/10 text-green-500",
                                      overdue: "bg-red-500/10 text-red-500",
                                      reassigned: "bg-orange-500/10 text-orange-500",
                                    };
                                    const labels: Record<string, string> = {
                                      upcoming: "Pending",
                                      in_progress: "In Progress",
                                      under_review: "Under Review",
                                      completed: "Completed",
                                      overdue: "Overdue",
                                      reassigned: "Reassigned",
                                    };
                                    return (
                                      <span key={t.id} className={`inline-block rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${styles[t.status] || "bg-secondary text-muted-foreground"}`}>
                                        {labels[t.status] || t.status}
                                      </span>
                                    );
                                  })
                                ) : (
                                  <span className="text-xs text-muted-foreground">—</span>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl border bg-secondary/40 p-2.5">
      <div className="font-display text-lg font-bold">{value}</div>
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
    </div>
  );
}
