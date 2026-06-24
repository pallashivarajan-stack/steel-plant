import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useData } from "@/lib/data-context";
import { ArrowLeft, Users } from "lucide-react";

export const Route = createFileRoute("/admin/departments/$departmentId")({
  component: DepartmentDetailPage,
});

function DepartmentDetailPage() {
  const { departmentId } = Route.useParams();
  const navigate = useNavigate();
  const { getDepartment, getEmployeesByDepartment, getTasksByDepartment, employees, roles, shifts } = useData();

  const department = getDepartment(departmentId);
  const deptEmployees = useMemo(() => getEmployeesByDepartment(departmentId), [departmentId, employees]);
  const deptTasks = useMemo(() => getTasksByDepartment(departmentId), [departmentId, employees]);

  if (!department) {
    return (
      <div className="space-y-6 animate-fade-up">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate({ to: "/admin/departments" })}><ArrowLeft className="size-5" /></Button>
          <h1 className="font-display text-2xl font-bold">Department not found</h1>
        </div>
      </div>
    );
  }

  const presentToday = deptEmployees.filter(e => e.status === "active").length;
  const absentToday = deptEmployees.filter(e => e.status === "on_leave" || e.status === "inactive").length;

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate({ to: "/admin/departments" })}><ArrowLeft className="size-5" /></Button>
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight">{department.name}</h1>
          <p className="text-sm text-muted-foreground">Head: {department.head} · {deptEmployees.length} employees</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">
              <Users className="size-5" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Total Employees</div>
              <div className="text-2xl font-bold">{deptEmployees.length}</div>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-lg bg-[oklch(0.68_0.16_152)]/10 text-[oklch(0.45_0.14_152)]">
              <Users className="size-5" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Present Employees</div>
              <div className="text-2xl font-bold text-green-500">{presentToday}</div>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-lg bg-destructive/10 text-destructive">
              <Users className="size-5" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Absent Employees</div>
              <div className="text-2xl font-bold text-red-400">{absentToday}</div>
            </div>
          </div>
        </Card>
      </div>

      <Card className="overflow-hidden">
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
              {deptEmployees.map(emp => {
                const role = roles.find(r => r.id === emp.roleId);
                const shift = shifts.find(s => s.id === emp.shiftId);
                const empTasks = deptTasks.filter(t => t.assigneeId === emp.id);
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
                        {shift?.name || "—"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-col gap-1">
                        {empTasks.length > 0 ? (
                          empTasks.map(t => (
                            <span key={t.id} className="truncate max-w-[220px] rounded-md bg-secondary/60 px-2 py-0.5 text-[11px] text-muted-foreground">
                              {t.title}
                            </span>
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
                            const statusStyles: Record<string, string> = {
                              upcoming: "bg-yellow-500/10 text-yellow-500",
                              in_progress: "bg-blue-500/10 text-blue-500",
                              under_review: "bg-purple-500/10 text-purple-500",
                              completed: "bg-green-500/10 text-green-500",
                              overdue: "bg-red-500/10 text-red-500",
                              reassigned: "bg-orange-500/10 text-orange-500",
                            };
                            const statusLabels: Record<string, string> = {
                              upcoming: "Pending",
                              in_progress: "In Progress",
                              under_review: "Under Review",
                              completed: "Completed",
                              overdue: "Overdue",
                              reassigned: "Reassigned",
                            };
                            return (
                              <span key={t.id} className={`inline-block rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${statusStyles[t.status] || "bg-secondary text-muted-foreground"}`}>
                                {statusLabels[t.status] || t.status}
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
      </Card>
    </div>
  );
}
