import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";
import { PageHeader } from "@/components/erp/portal-shell";
import { getEmployee, attendanceForEmployee } from "@/lib/erp-data";
import { StatCard } from "@/components/erp/stat-card";
import { UserCheck, UserX, PlaneTakeoff, CalendarDays } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/employee/attendance")({ component: AttPage });

function AttPage() {
  const { user } = useAuth();
  const records = attendanceForEmployee(user!.id);
  const present = records.filter((r) => r.status === "present").length;
  const absent = records.filter((r) => r.status === "absent").length;
  const leave = records.filter((r) => r.status === "leave").length;
  const holiday = records.filter((r) => r.status === "holiday").length;

  return (
    <div className="space-y-6 animate-fade-up">
      <PageHeader title="My Attendance" subtitle="Last 30 days" />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard
          label="Present"
          value={present}
          icon={<UserCheck className="size-5" />}
          accent="green"
        />
        <StatCard
          label="Absent"
          value={absent}
          icon={<UserX className="size-5" />}
          accent="orange"
          trend="down"
        />
        <StatCard
          label="Leave"
          value={leave}
          icon={<PlaneTakeoff className="size-5" />}
          accent="violet"
          trend="flat"
        />
        <StatCard
          label="Holidays"
          value={holiday}
          icon={<CalendarDays className="size-5" />}
          accent="navy"
          trend="flat"
        />
      </div>

      <div className="rounded-2xl border bg-card p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-bold">Calendar</h3>
            <p className="text-xs text-muted-foreground">Color-coded daily status</p>
          </div>
          <div className="flex flex-wrap gap-3 text-xs">
            <Legend color="bg-[oklch(0.68_0.16_152)]" label="Present" />
            <Legend color="bg-destructive" label="Absent" />
            <Legend color="bg-[oklch(0.82_0.16_80)]" label="Leave" />
            <Legend color="bg-[oklch(0.62_0.18_258)]" label="Holiday" />
          </div>
        </div>
        <div className="grid grid-cols-7 gap-2 sm:grid-cols-10">
          {records.map((r) => (
            <div
              key={r.id}
              className={cn(
                "aspect-square rounded-lg text-center text-[10px] font-bold uppercase tracking-wider text-white shadow-sm",
                r.status === "present" && "bg-[oklch(0.68_0.16_152)]",
                r.status === "absent" && "bg-destructive",
                r.status === "leave" && "bg-[oklch(0.82_0.16_80)] text-[oklch(0.2_0.04_60)]",
                r.status === "holiday" && "bg-[oklch(0.62_0.18_258)]",
              )}
            >
              <div className="grid h-full place-items-center">{new Date(r.date).getDate()}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-muted-foreground">
      <span className={cn("size-3 rounded-full", color)} /> {label}
    </span>
  );
}
