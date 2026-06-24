import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useData } from "@/lib/data-context";
import { ArrowLeft, Clock, Users, Building2 } from "lucide-react";

export const Route = createFileRoute("/admin/shifts/$shiftId")({
  component: ShiftDetailPage,
});

function ShiftDetailPage() {
  const { shiftId } = Route.useParams();
  const navigate = useNavigate();
  const { shifts, employees, roles, departments, getEmployeesByShift, getTasksByEmployee } = useData();

  const shift = shifts.find(s => s.id === shiftId);
  const shiftEmployees = useMemo(() => getEmployeesByShift(shiftId), [shiftId, employees]);

  const grouped = useMemo(() => {
    const map = new Map<string, typeof shiftEmployees>();
    shiftEmployees.forEach(emp => {
      const deptId = emp.departmentId;
      if (!map.has(deptId)) map.set(deptId, []);
      map.get(deptId)!.push(emp);
    });
    return Array.from(map.entries()).sort();
  }, [shiftEmployees]);

  if (!shift) {
    return (
      <div className="space-y-6 animate-fade-up">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate({ to: "/admin/shifts" })}><ArrowLeft className="size-5" /></Button>
          <h1 className="font-display text-2xl font-bold">Shift not found</h1>
        </div>
      </div>
    );
  }

  const iconColors: Record<string, string> = {
    s1: "bg-amber-500/15 text-amber-500",
    s2: "bg-orange-500/15 text-orange-500",
    s3: "bg-indigo-500/15 text-indigo-500",
    s4: "bg-slate-500/15 text-slate-500",
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate({ to: "/admin/shifts" })}><ArrowLeft className="size-5" /></Button>
        <div className="flex items-center gap-4">
          <div className={`grid size-12 place-items-center rounded-xl ${iconColors[shiftId] || "bg-primary/10 text-primary"}`}>
            <Clock className="size-6" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight">{shift.name}</h1>
            <p className="text-sm text-muted-foreground">{shift.start} – {shift.end} · {shift.type} · {shiftEmployees.length} employees</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary"><Clock className="size-5" /></div>
            <div>
              <div className="text-xs text-muted-foreground">Start / End</div>
              <div className="text-xl font-bold">{shift.start} – {shift.end}</div>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-lg bg-blue-500/10 text-blue-500"><Users className="size-5" /></div>
            <div>
              <div className="text-xs text-muted-foreground">Employees</div>
              <div className="text-xl font-bold">{shiftEmployees.length}</div>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-lg bg-purple-500/10 text-purple-500"><Building2 className="size-5" /></div>
            <div>
              <div className="text-xs text-muted-foreground">Departments</div>
              <div className="text-xl font-bold">{grouped.length}</div>
            </div>
          </div>
        </Card>
      </div>

      {grouped.map(([deptId, emps]) => {
        const dept = departments.find(d => d.id === deptId);
        return (
          <div key={deptId}>
            <div className="flex items-center gap-2 mb-3">
              <div className="size-2.5 rounded-full" style={{ background: dept?.color || "oklch(0.5 0 0)" }} />
              <h2 className="font-display text-lg font-bold">{dept?.name || deptId}</h2>
              <span className="text-xs text-muted-foreground">· {emps.length} employees</span>
            </div>
            <Card className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-secondary/60 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    <tr>
                      <th className="px-4 py-3">Employee Name</th>
                      <th className="px-4 py-3">Employee ID</th>
                      <th className="px-4 py-3">Designation</th>
                      <th className="px-4 py-3">Assigned Tasks</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {emps.map(emp => {
                      const role = roles.find(r => r.id === emp.roleId);
                      const empTasks = getTasksByEmployee(emp.id);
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
                                {empTasks.slice(0, 4).map(t => (
                                  <span key={t.id} className="truncate max-w-[180px] rounded-md bg-secondary/60 px-2 py-0.5 text-[11px] text-muted-foreground">{t.title}</span>
                                ))}
                                {empTasks.length > 4 && <span className="text-[10px] text-muted-foreground">+{empTasks.length - 4} more</span>}
                              </div>
                            ) : (
                              <span className="text-xs text-muted-foreground">—</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        );
      })}
    </div>
  );
}
