import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/erp/portal-shell";
import { roles, shifts } from "@/lib/erp-data";
import { useData } from "@/lib/data-context";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Search, Plus, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";

export const Route = createFileRoute("/admin/employees")({
  component: EmployeesPage,
});

function EmployeesPage() {
  const { employees, departments, addEmployee, removeEmployee } = useData();
  const [q, setQ] = useState("");
  const [dept, setDept] = useState<string>("all");
  const [dialogOpen, setDialogOpen] = useState(false);

  const filtered = useMemo(() => employees.filter(e => {
    const matchesQ = !q || e.name.toLowerCase().includes(q.toLowerCase()) || e.id.toLowerCase().includes(q.toLowerCase()) || e.email.includes(q.toLowerCase());
    const matchesD = dept === "all" || e.departmentId === dept;
    return matchesQ && matchesD;
  }), [q, dept, employees]);

  const grouped = useMemo(() => {
    const map = new Map<string, typeof filtered>();
    const depts = dept === "all" ? departments : departments.filter(d => d.id === dept);
    depts.forEach(d => {
      const emps = filtered.filter(e => e.departmentId === d.id);
      if (emps.length) map.set(d.id, emps);
    });
    return map;
  }, [filtered, departments, dept]);

  return (
    <div className="space-y-6 animate-fade-up">
      <PageHeader
        title="Employees"
        subtitle={`${employees.length} people across ${departments.length} departments`}
        action={
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button className="rounded-xl gradient-accent text-[oklch(0.16_0.04_255)] font-bold shadow-luxe hover:opacity-95">
                <Plus className="mr-1.5 size-4" /> Add Employee
              </Button>
            </DialogTrigger>
            <AddEmployeeDialog
              departments={departments}
              roles={roles}
              shifts={shifts}
              onAdd={addEmployee}
              onClose={() => setDialogOpen(false)}
            />
          </Dialog>
        }
      />

      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={e => setQ(e.target.value)} placeholder="Search by name, ID, email…" className="h-11 rounded-xl pl-10" />
        </div>
        <select value={dept} onChange={e => setDept(e.target.value)} className="h-11 rounded-xl border bg-card px-3 text-sm font-medium">
          <option value="all">All departments</option>
          {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
        </select>
      </div>

      {[...grouped.entries()].map(([deptId, emps]) => {
        const dept = departments.find(d => d.id === deptId)!;
        return (
          <section key={deptId} className="overflow-hidden rounded-2xl border bg-card">
            <div className="flex items-center gap-3 px-5 py-4 border-b" style={{ background: `${dept.color}10` }}>
              <div className="size-3 rounded-full" style={{ background: dept.color }} />
              <h2 className="font-display text-base font-bold">{dept.name}</h2>
              <span className="text-xs text-muted-foreground">· {emps.length} employee{emps.length > 1 ? "s" : ""}</span>
              <span className="ml-auto text-xs text-muted-foreground">Head: {dept.head}</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-secondary/60 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="px-5 py-3">Employee</th>
                    <th className="px-5 py-3">Role</th>
                    <th className="px-5 py-3">Shift</th>
                    <th className="px-5 py-3">Attendance</th>
                    <th className="px-5 py-3">Performance</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {emps.map(e => {
                    const r = roles.find(x => x.id === e.roleId);
                    const s = shifts.find(x => x.id === e.shiftId);
                    return (
                      <tr key={e.id} className="transition hover:bg-secondary/40">
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-3">
                            <Avatar className="size-9"><AvatarImage src={e.avatar} /><AvatarFallback>{e.name[0]}</AvatarFallback></Avatar>
                            <div>
                              <div className="font-semibold">{e.name}</div>
                              <div className="text-xs text-muted-foreground">{e.id} · {e.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3">{r?.name}</td>
                        <td className="px-5 py-3 text-muted-foreground">{s?.name}</td>
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 w-20 overflow-hidden rounded-full bg-secondary">
                              <div className="h-full rounded-full gradient-accent" style={{ width: `${e.attendance}%` }} />
                            </div>
                            <span className="text-xs font-semibold">{e.attendance}%</span>
                          </div>
                        </td>
                        <td className="px-5 py-3">
                          <span className="font-display text-base font-bold">{e.performance}</span>
                        </td>
                        <td className="px-5 py-3">
                          <StatusBadge status={e.status} />
                        </td>
                        <td className="px-5 py-3 text-right">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => {
                              if (window.confirm(`Delete ${e.name} (${e.id})?`)) {
                                removeEmployee(e.id);
                              }
                            }}
                            className="text-muted-foreground hover:text-destructive"
                          >
                            <Trash2 className="size-4" />
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        );
      })}

      <div className="flex items-center justify-between rounded-2xl border bg-card px-5 py-3 text-xs text-muted-foreground">
        <span>Showing {filtered.length} of {employees.length}</span>
        <div className="flex gap-1">
          <Button variant="outline" size="sm" className="rounded-lg">Previous</Button>
          <Button variant="outline" size="sm" className="rounded-lg">Next</Button>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: "active" | "on_leave" | "inactive" }) {
  const m = {
    active: "bg-[oklch(0.68_0.16_152)]/15 text-[oklch(0.45_0.14_152)]",
    on_leave: "bg-[oklch(0.82_0.16_80)]/20 text-[oklch(0.45_0.14_80)]",
    inactive: "bg-secondary text-muted-foreground",
  } as const;
  const t = status === "on_leave" ? "On leave" : status === "active" ? "Active" : "Inactive";
  return <Badge variant="outline" className={`border-0 ${m[status]} text-[10px] font-bold uppercase tracking-wider`}>{t}</Badge>;
}

function AddEmployeeDialog({
  departments, roles, shifts, onAdd, onClose,
}: {
  departments: { id: string; name: string }[];
  roles: { id: string; name: string }[];
  shifts: { id: string; name: string }[];
  onAdd: (data: { name: string; email: string; phone: string; departmentId: string; roleId: string; shiftId: string }) => void;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [departmentId, setDepartmentId] = useState(departments[0]?.id || "");
  const [roleId, setRoleId] = useState(roles[0]?.id || "");
  const [shiftId, setShiftId] = useState(shifts[0]?.id || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    onAdd({ name: name.trim(), email: email.trim(), phone: phone.trim(), departmentId, roleId, shiftId });
    onClose();
  };

  return (
    <DialogContent className="sm:max-w-md">
      <DialogHeader>
        <DialogTitle>Add Employee</DialogTitle>
      </DialogHeader>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="emp-name">Full Name</Label>
          <Input id="emp-name" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Rahul Verma" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="emp-email">Email</Label>
          <Input id="emp-email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="e.g. rahul.verma@nexora.io" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="emp-phone">Phone</Label>
          <Input id="emp-phone" value={phone} onChange={e => setPhone(e.target.value)} placeholder="e.g. +91 9876543210" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="emp-dept">Department</Label>
          <select id="emp-dept" value={departmentId} onChange={e => setDepartmentId(e.target.value)} className="flex h-9 w-full rounded-md border border-input bg-popover px-3 py-2 text-sm text-popover-foreground shadow-sm">
            {departments.map(d => <option key={d.id} value={d.id} className="text-popover-foreground bg-popover">{d.name}</option>)}
          </select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="emp-role">Role</Label>
          <select id="emp-role" value={roleId} onChange={e => setRoleId(e.target.value)} className="flex h-9 w-full rounded-md border border-input bg-popover px-3 py-2 text-sm text-popover-foreground shadow-sm">
            {roles.map(r => <option key={r.id} value={r.id} className="text-popover-foreground bg-popover">{r.name}</option>)}
          </select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="emp-shift">Shift</Label>
          <select id="emp-shift" value={shiftId} onChange={e => setShiftId(e.target.value)} className="flex h-9 w-full rounded-md border border-input bg-popover px-3 py-2 text-sm text-popover-foreground shadow-sm">
            {shifts.map(s => <option key={s.id} value={s.id} className="text-popover-foreground bg-popover">{s.name}</option>)}
          </select>
        </div>
        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
          <Button type="submit" className="gradient-accent text-[oklch(0.16_0.04_255)] font-bold">Add Employee</Button>
        </div>
      </form>
    </DialogContent>
  );
}
