import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";
import { PageHeader } from "@/components/erp/portal-shell";
import { getEmployee, getRole, getShift } from "@/lib/erp-data";
import { Briefcase, Clock, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/employee/shift")({ component: ShiftPage });

const RESPONSIBILITIES = [
  "Deliver assigned tasks within target hours",
  "Coordinate handoffs with previous and next shift",
  "Maintain quality standards and documentation",
  "Escalate blockers to the shift lead promptly",
  "Mentor junior associates during overlap windows",
];

const HISTORY = [
  { period: "Aug 2024 → present", shift: "Day Shift", note: "Reassigned for ops alignment" },
  { period: "Feb 2024 → Jul 2024", shift: "Morning Shift", note: "Promoted to senior tier" },
  { period: "Sep 2023 → Jan 2024", shift: "Evening Shift", note: "Joined Engineering" },
];

function ShiftPage() {
  const { user } = useAuth();
  const e = getEmployee(user!.id)!;
  const r = getRole(e.roleId)!;
  const s = getShift(e.shiftId)!;

  return (
    <div className="space-y-6 animate-fade-up">
      <PageHeader title="My Role & Shift" subtitle="Your authority, hours and history" />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border bg-card p-6">
          <div className="flex items-center gap-3">
            <div className="grid size-12 place-items-center rounded-xl gradient-navy text-white">
              <Briefcase className="size-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold">{r.name}</h3>
              <p className="text-xs text-muted-foreground">Authority level {r.level}</p>
            </div>
          </div>
          <h4 className="mt-6 text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Responsibilities
          </h4>
          <ul className="mt-3 space-y-2">
            {RESPONSIBILITIES.map((r) => (
              <li key={r} className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[oklch(0.55_0.14_152)]" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border bg-card p-6">
          <div className="flex items-center gap-3">
            <div className="grid size-12 place-items-center rounded-xl gradient-accent text-[oklch(0.16_0.04_255)]">
              <Clock className="size-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold">{s.name}</h3>
              <p className="text-xs text-muted-foreground">
                {s.start} → {s.end}
              </p>
            </div>
          </div>
          <h4 className="mt-6 text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Shift History
          </h4>
          <ol className="mt-3 space-y-3 border-l pl-4">
            {HISTORY.map((h, i) => (
              <li key={i} className="relative">
                <span className="absolute -left-[22px] top-1.5 size-2 rounded-full gradient-accent" />
                <div className="text-sm font-semibold">{h.shift}</div>
                <div className="text-xs text-muted-foreground">
                  {h.period} · {h.note}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
