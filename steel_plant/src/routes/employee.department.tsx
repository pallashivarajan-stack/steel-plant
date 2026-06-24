import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";
import { PageHeader } from "@/components/erp/portal-shell";
import { getEmployee, employees, getDepartment } from "@/lib/erp-data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Building2 } from "lucide-react";

export const Route = createFileRoute("/employee/department")({ component: DeptPage });

function DeptPage() {
  const { user } = useAuth();
  const e = getEmployee(user!.id)!;
  const d = getDepartment(e.departmentId)!;
  const team = employees.filter((e) => e.departmentId === d.id);
  const present = Math.round(team.length * 0.86);

  return (
    <div className="space-y-6 animate-fade-up">
      <PageHeader title="My Department" subtitle={d.name} />
      <div className="overflow-hidden rounded-3xl border bg-card">
        <div className="gradient-navy p-6 text-white sm:p-8">
          <div className="flex items-center gap-4">
            <div
              className="grid size-14 place-items-center rounded-2xl text-white shadow-luxe"
              style={{ background: d.color }}
            >
              <Building2 className="size-6" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight">{d.name}</h2>
              <p className="text-sm text-white/70">Led by {d.head}</p>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3">
            <Stat label="Members" value={team.length} />
            <Stat label="Present today" value={present} />
            <Stat label="Productivity" value="88%" />
          </div>
        </div>
        <div className="p-6">
          <h3 className="font-display text-base font-bold">Team members</h3>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {team.slice(0, 12).map((e) => (
              <div
                key={e.id}
                className="flex items-center gap-3 rounded-xl border bg-secondary/30 p-3"
              >
                <Avatar className="size-10">
                  <AvatarImage src={e.avatar} />
                  <AvatarFallback>{e.name[0]}</AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold">{e.name}</div>
                  <div className="truncate text-xs text-muted-foreground">{e.id}</div>
                </div>
                <span className="text-xs font-bold">{e.performance}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur">
      <div className="text-[10px] uppercase tracking-wider text-white/60">{label}</div>
      <div className="font-display text-lg font-bold">{value}</div>
    </div>
  );
}
