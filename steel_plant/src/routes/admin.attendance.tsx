import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { PageHeader } from "@/components/erp/portal-shell";
import { employees, attendanceForEmployee, shifts } from "@/lib/erp-data";
import { useData } from "@/lib/data-context";
import { StatCard } from "@/components/erp/stat-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar } from "@/components/ui/calendar";
import { Card } from "@/components/ui/card";
import { UserCheck, UserX, PlaneTakeoff, CalendarDays, Sunrise, Sun, Sunset, Moon } from "lucide-react";

const SHIFT_ICONS: Record<string, React.ReactNode> = {
  s1: <Sunrise className="size-4" />, s2: <Sun className="size-4" />,
  s3: <Sunset className="size-4" />, s4: <Moon className="size-4" />,
};

const SHIFT_COLORS: Record<string, string> = {
  s1: "text-amber-500", s2: "text-orange-500", s3: "text-indigo-500",
};

export const Route = createFileRoute("/admin/attendance")({ component: AttendancePage });

function AttendancePage() {
  const { departments } = useData();
  const [selected, setSelected] = useState<Date>(new Date());
  const [view, setView] = useState<"month" | "week">("month");

  const dateStr = selected.toISOString().slice(0, 10);

  const dayAttendance = useMemo(() => {
    return employees.map(e => {
      const records = attendanceForEmployee(e.id);
      const record = records.find(r => r.date === dateStr);
      let status: "present" | "absent" | "leave" | "holiday" = record?.status || "absent";
      if (e.status === "on_leave" && status === "present") status = "leave";
      return { e, status };
    });
  }, [dateStr]);

  const present = dayAttendance.filter(d => d.status === "present").length;
  const absent = dayAttendance.filter(d => d.status === "absent").length;
  const leave = dayAttendance.filter(d => d.status === "leave").length;
  const holiday = dayAttendance.filter(d => d.status === "holiday").length;

  const coverage = employees.length - holiday > 0 ? Math.round((present / (employees.length - holiday)) * 100) : 0;

  return (
    <div className="space-y-6 animate-fade-up">
      <PageHeader title="Attendance" subtitle="Weekly & monthly · date-wise reports" />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[340px_1fr]">
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <CalendarDays className="size-4 text-muted-foreground" />
            <span className="text-sm font-semibold">Select Date</span>
            <div className="ml-auto flex rounded-lg border text-xs">
              <button className={`px-2.5 py-1 rounded-l-lg transition ${view === "month" ? "bg-primary text-primary-foreground" : ""}`} onClick={() => setView("month")}>Month</button>
              <button className={`px-2.5 py-1 rounded-r-lg transition ${view === "week" ? "bg-primary text-primary-foreground" : ""}`} onClick={() => setView("week")}>Week</button>
            </div>
          </div>
          <Calendar
            mode="single"
            selected={selected}
            onSelect={d => d && setSelected(d)}
            numberOfMonths={view === "month" ? 1 : 1}
            fixedWeeks={view === "week"}
            className="mx-auto"
          />
          <div className="mt-3 flex items-center justify-between rounded-xl bg-secondary/40 px-3 py-2 text-xs">
            <span className="text-muted-foreground">{selected.toLocaleDateString(undefined, { weekday: "long" })}</span>
            <span className="font-semibold">{selected.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}</span>
          </div>
        </Card>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <StatCard label="Present" value={present} icon={<UserCheck className="size-5" />} accent="green" />
            <StatCard label="Absent" value={absent} icon={<UserX className="size-5" />} accent="orange" trend="down" />
            <StatCard label="On Leave" value={leave} icon={<PlaneTakeoff className="size-5" />} accent="violet" trend="flat" />
            <StatCard label="Coverage" value={`${coverage}%`} icon={<CalendarDays className="size-5" />} accent="navy" />
          </div>

          <div className="rounded-2xl border bg-card">
            <div className="border-b px-5 py-4">
              <h3 className="font-display text-base font-bold">Roll Call — {selected.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}</h3>
            </div>

            {(["present", "absent", "leave"] as const).map(status => {
              const items = dayAttendance.filter(d => d.status === status);
              if (!items.length) return null;
              const grouped = new Map<string, typeof items>();
              items.forEach(({ e }) => {
                const dept = departments.find(d => d.id === e.departmentId);
                const key = dept?.name || "Unknown";
                if (!grouped.has(key)) grouped.set(key, []);
                grouped.get(key)!.push(items.find(d => d.e.id === e.id)!);
              });
              return (
                <div key={status} className="border-b last:border-b-0">
                  <div className="flex items-center gap-2 px-5 pt-4 pb-2">
                    <span className={`size-2 rounded-full ${status === "present" ? "bg-[oklch(0.55_0.14_152)]" : status === "absent" ? "bg-destructive" : "bg-[oklch(0.82_0.16_80)]"}`} />
                    <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{status}</span>
                    <span className="text-xs text-muted-foreground">· {items.length}</span>
                  </div>
                  <div className="space-y-1 px-5 pb-4">
                    {[...grouped.entries()].map(([deptName, deptItems]) => (
                      <div key={deptName} className="flex flex-wrap items-center gap-2 rounded-lg bg-secondary/30 px-3 py-2">
                        <span className="text-[10px] font-semibold text-muted-foreground min-w-[140px]">{deptName}</span>
                        <div className="flex flex-wrap gap-1.5">
                          {deptItems.slice(0, 6).map(({ e }) => {
                            const s = shifts.find(sh => sh.id === e.shiftId);
                            return (
                              <div key={e.id} className="flex items-center gap-1.5 rounded-md bg-card px-2 py-1 text-xs">
                                <Avatar className="size-5"><AvatarImage src={e.avatar} /><AvatarFallback className="text-[8px]">{e.name[0]}</AvatarFallback></Avatar>
                                <span className="font-medium">{e.name}</span>
                                {s && <span className={SHIFT_COLORS[s.id] || "text-muted-foreground"}>{SHIFT_ICONS[s.id]}</span>}
                              </div>
                            );
                          })}
                          {deptItems.length > 6 && <span className="text-[10px] text-muted-foreground self-center">+{deptItems.length - 6}</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
