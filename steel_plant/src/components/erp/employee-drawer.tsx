"use client";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useData } from "@/lib/data-context";
import { CalendarClock, Clock, Mail, Phone, UserRound, Briefcase, Calendar, CheckCircle2 } from "lucide-react";

interface Props {
  employeeId: string | null;
  onClose: () => void;
}

export function EmployeeDrawer({ employeeId, onClose }: Props) {
  const { getEmployee, getDepartment, getShift, getTasksByEmployee, updateEmployee, roles } = useData();
  const emp = employeeId ? getEmployee(employeeId) : null;
  const dept = emp ? getDepartment(emp.departmentId) : null;
  const shift = emp ? getShift(emp.shiftId) : null;
  const empTasks = emp ? getTasksByEmployee(emp.id) : [];
  const role = emp ? roles.find(r => r.id === emp.roleId) : null;

  const upcoming = empTasks.filter(t => t.status === "upcoming" || t.status === "in_progress");
  const completed = empTasks.filter(t => t.status === "completed");

  if (!emp) return null;

  return (
    <Sheet open={!!employeeId} onOpenChange={o => !o && onClose()}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader className="pb-4 border-b">
          <SheetTitle className="text-left">Employee Profile</SheetTitle>
        </SheetHeader>

        <div className="space-y-6 pt-6">
          <div className="flex items-center gap-4">
            <Avatar className="size-16 ring-2 ring-border">
              <AvatarImage src={emp.avatar} />
              <AvatarFallback className="text-lg">{emp.name[0]}</AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-lg font-bold">{emp.name}</h2>
              <p className="text-sm text-muted-foreground">{emp.id}</p>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant={emp.status === "active" ? "default" : emp.status === "on_leave" ? "secondary" : "outline"}>
                  {emp.status === "on_leave" ? "On Leave" : emp.status === "active" ? "Active" : "Inactive"}
                </Badge>
                {role && <Badge variant="outline">{role.name}</Badge>}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border bg-card p-3 space-y-1">
              <div className="flex items-center gap-2 text-xs text-muted-foreground"><Mail className="size-3" /> Email</div>
              <p className="text-sm font-medium truncate">{emp.email}</p>
            </div>
            <div className="rounded-xl border bg-card p-3 space-y-1">
              <div className="flex items-center gap-2 text-xs text-muted-foreground"><Phone className="size-3" /> Phone</div>
              <p className="text-sm font-medium">{emp.phone}</p>
            </div>
            <div className="rounded-xl border bg-card p-3 space-y-1">
              <div className="flex items-center gap-2 text-xs text-muted-foreground"><Briefcase className="size-3" /> Department</div>
              <p className="text-sm font-medium">{dept?.name || "—"}</p>
            </div>
            <div className="rounded-xl border bg-card p-3 space-y-1">
              <div className="flex items-center gap-2 text-xs text-muted-foreground"><Clock className="size-3" /> Shift</div>
              <p className="text-sm font-medium">{shift?.name || "—"} ({shift?.start}–{shift?.end})</p>
            </div>
            <div className="rounded-xl border bg-card p-3 space-y-1">
              <div className="flex items-center gap-2 text-xs text-muted-foreground"><Calendar className="size-3" /> Joined</div>
              <p className="text-sm font-medium">{emp.joinedAt}</p>
            </div>
            <div className="rounded-xl border bg-card p-3 space-y-1">
              <div className="flex items-center gap-2 text-xs text-muted-foreground"><CalendarClock className="size-3" /> Manager</div>
              <p className="text-sm font-medium">{emp.manager}</p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-2">Performance</h3>
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl border bg-card p-3 text-center">
                <div className="text-2xl font-bold">{emp.performance}</div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Score</div>
              </div>
              <div className="rounded-xl border bg-card p-3 text-center">
                <div className="text-2xl font-bold">{emp.attendance}%</div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Attendance</div>
              </div>
              <div className="rounded-xl border bg-card p-3 text-center">
                <div className="text-2xl font-bold">{emp.taskCompletion}%</div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Tasks</div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-3">Assigned Tasks ({upcoming.length} active)</h3>
            <div className="space-y-2">
              {upcoming.slice(0, 5).map(t => (
                <div key={t.id} className="rounded-xl border bg-card p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-medium">{t.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">Due: {t.dueDate}</p>
                    </div>
                    <Badge variant="outline" className="shrink-0 text-[10px]">{t.status.replace("_", " ")}</Badge>
                  </div>
                  <Progress value={t.progress} className="mt-2 h-1.5" />
                </div>
              ))}
              {upcoming.length === 0 && <p className="text-sm text-muted-foreground">No active tasks</p>}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-3">Completed Tasks ({completed.length})</h3>
            <div className="space-y-1.5">
              {completed.slice(0, 3).map(t => (
                <div key={t.id} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="size-4 text-green-500 shrink-0" />
                  <span>{t.title}</span>
                </div>
              ))}
              {completed.length === 0 && <p className="text-sm text-muted-foreground">No completed tasks</p>}
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
