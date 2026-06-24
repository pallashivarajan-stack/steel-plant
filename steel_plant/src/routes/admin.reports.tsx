import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo, useRef } from "react";
import { PageHeader } from "@/components/erp/portal-shell";
import { useData } from "@/lib/data-context";
import { employees as allEmployees, attendanceForEmployee, shifts } from "@/lib/erp-data";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar } from "@/components/ui/calendar";
import { FileText, Download, TrendingUp, Users, Clock, Building2, BarChart3, UserCheck, UserX, PlaneTakeoff, Sunrise, Sun, Sunset, Moon } from "lucide-react";

const SHIFT_ICONS: Record<string, React.ReactNode> = {
  s1: <Sunrise className="size-3.5" />, s2: <Sun className="size-3.5" />,
  s3: <Sunset className="size-3.5" />, s4: <Moon className="size-3.5" />,
};
const SHIFT_COLORS: Record<string, string> = {
  s1: "text-amber-500", s2: "text-orange-500", s3: "text-indigo-500",
};

export const Route = createFileRoute("/admin/reports")({ component: ReportsPage });

const reports = [
  { id: "master", title: "Employee Master Report", desc: "Complete roster with roles, shifts and tenure.", icon: <Users className="size-5" /> },
  { id: "attendance", title: "Attendance Report", desc: "Daily, weekly and monthly attendance breakdown.", icon: <Clock className="size-5" /> },
  { id: "performance", title: "Performance Report", desc: "Composite scores, rankings, growth deltas.", icon: <TrendingUp className="size-5" /> },
  { id: "shift", title: "Shift Coverage Report", desc: "Shift-wise headcount, productivity, gaps.", icon: <BarChart3 className="size-5" /> },
  { id: "dept-perf", title: "Department Performance", desc: "Department KPIs and comparisons.", icon: <Building2 className="size-5" /> },
  { id: "productivity", title: "Productivity Trends", desc: "Quarterly productivity over the year.", icon: <TrendingUp className="size-5" /> },
];

function ReportsPage() {
  const [activeReport, setActiveReport] = useState<string | null>(null);
  const printRef = useRef<HTMLDivElement>(null);

  function downloadPDF() {
    window.print();
  }

  return (
    <div className="space-y-6 animate-fade-up">
      <PageHeader title="Reports & Analytics" subtitle="Generate enterprise-grade exports in seconds" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {reports.map(r => (
          <div key={r.id} className="group cursor-pointer rounded-2xl border bg-card p-6 transition hover:shadow-luxe" onClick={() => setActiveReport(r.id)}>
            <div className="flex items-start justify-between">
              <div className="grid size-12 place-items-center rounded-xl gradient-navy text-white">{r.icon}</div>
              <Download className="size-4 text-muted-foreground transition group-hover:text-accent" />
            </div>
            <h3 className="mt-4 font-display text-base font-bold">{r.title}</h3>
            <p className="mt-1 text-xs text-muted-foreground">{r.desc}</p>
            <div className="mt-4 flex gap-2">
              <Button variant="outline" size="sm" className="flex-1 rounded-lg" onClick={e => { e.stopPropagation(); }}><FileText className="mr-1 size-3.5" /> Excel</Button>
              <Button variant="outline" size="sm" className="flex-1 rounded-lg" onClick={e => { e.stopPropagation(); setActiveReport(r.id); }}><FileText className="mr-1 size-3.5" /> PDF</Button>
            </div>
          </div>
        ))}
      </div>

      <div className="hidden print:block">
        <PrintView reportId={activeReport || ""} />
      </div>

      {activeReport === "master" && (
        <MasterReportDialog open={!!activeReport} onClose={() => setActiveReport(null)} onDownload={downloadPDF} />
      )}
      {activeReport === "attendance" && (
        <AttendanceReportDialog open={!!activeReport} onClose={() => setActiveReport(null)} onDownload={downloadPDF} />
      )}
      {activeReport === "performance" && (
        <PerformanceReportDialog open={!!activeReport} onClose={() => setActiveReport(null)} onDownload={downloadPDF} />
      )}
      {activeReport === "shift" && (
        <ShiftReportDialog open={!!activeReport} onClose={() => setActiveReport(null)} onDownload={downloadPDF} />
      )}
      {activeReport === "dept-perf" && (
        <DeptPerfReportDialog open={!!activeReport} onClose={() => setActiveReport(null)} onDownload={downloadPDF} />
      )}
      {activeReport === "productivity" && (
        <ProductivityReportDialog open={!!activeReport} onClose={() => setActiveReport(null)} onDownload={downloadPDF} />
      )}
    </div>
  );
}

function PrintView({ reportId }: { reportId: string }) {
  const { employees, departments, roles, tasks } = useData();
  if (!reportId) return null;
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-2">nexora — {reports.find(r => r.id === reportId)?.title}</h1>
      <p className="text-sm text-muted-foreground mb-6">Generated {new Date().toLocaleDateString()}</p>
      {reportId === "master" && (
        <table className="w-full text-sm border-collapse">
          <thead><tr className="border-b"><th className="text-left py-2">Name</th><th className="text-left py-2">ID</th><th className="text-left py-2">Dept</th><th className="text-left py-2">Role</th><th className="text-left py-2">Shift</th><th className="text-left py-2">Status</th></tr></thead>
          <tbody>{employees.map(e => { const d = departments.find(x => x.id === e.departmentId); const r = roles.find(x => x.id === e.roleId); const s = shifts.find(x => x.id === e.shiftId); return <tr key={e.id} className="border-b"><td className="py-1.5">{e.name}</td><td className="py-1.5">{e.id}</td><td className="py-1.5">{d?.name}</td><td className="py-1.5">{r?.name}</td><td className="py-1.5">{s?.name}</td><td className="py-1.5">{e.status}</td></tr>; })}</tbody>
        </table>
      )}
      {reportId === "attendance" && (
        <table className="w-full text-sm border-collapse">
          <thead><tr className="border-b"><th className="text-left py-2">Employee</th><th className="text-left py-2">ID</th><th className="text-left py-2">Dept</th><th className="text-left py-2">Shift</th><th className="text-left py-2">Status</th></tr></thead>
          <tbody>{employees.map(e => { const d = departments.find(x => x.id === e.departmentId); const todayRecord = attendanceForEmployee(e.id).find(r => r.date === new Date().toISOString().slice(0, 10)); const status = todayRecord?.status || "absent"; return <tr key={e.id} className="border-b"><td className="py-1.5">{e.name}</td><td className="py-1.5">{e.id}</td><td className="py-1.5">{d?.name}</td><td className="py-1.5">{shifts.find(s => s.id === e.shiftId)?.name}</td><td className="py-1.5">{status}</td></tr>; })}</tbody>
        </table>
      )}
      {reportId === "shift" && (
        <table className="w-full text-sm border-collapse">
          <thead><tr className="border-b"><th className="text-left py-2">Shift</th><th className="text-left py-2">Time</th><th className="text-left py-2">Employees</th><th className="text-left py-2">Productivity</th></tr></thead>
          <tbody>{shifts.map(s => { const emps = employees.filter(e => e.shiftId === s.id); const prod = 78 + (emps.length % 18); return <tr key={s.id} className="border-b"><td className="py-1.5">{s.name}</td><td className="py-1.5">{s.start}–{s.end}</td><td className="py-1.5">{emps.length}</td><td className="py-1.5">{prod}%</td></tr>; })}</tbody>
        </table>
      )}
    </div>
  );
}

function ReportHeader({ title, onClose, onDownload }: { title: string; onClose: () => void; onDownload: () => void }) {
  return (
    <DialogHeader className="flex-row items-center justify-between">
      <DialogTitle className="text-xl">{title}</DialogTitle>
      <div className="flex gap-2">
        <Button size="sm" variant="outline" className="rounded-lg" onClick={onDownload}><Download className="mr-1 size-3.5" /> PDF</Button>
      </div>
    </DialogHeader>
  );
}

function MasterReportDialog({ open, onClose, onDownload }: { open: boolean; onClose: () => void; onDownload: () => void }) {
  const { employees, departments, roles } = useData();
  return (
    <Dialog open={open} onOpenChange={o => { if (!o) onClose(); }}>
      <DialogContent className="sm:max-w-5xl max-h-[90vh] overflow-y-auto">
        <ReportHeader title="Employee Master Report" onClose={onClose} onDownload={onDownload} />
        <div className="space-y-4">
          {departments.map(d => {
            const emps = employees.filter(e => e.departmentId === d.id);
            return (
              <div key={d.id}>
                <div className="flex items-center gap-2 mb-2"><div className="size-2.5 rounded-full" style={{ background: d.color }} /><h3 className="font-display text-sm font-bold">{d.name}</h3><span className="text-xs text-muted-foreground">· {emps.length}</span></div>
                <div className="overflow-hidden rounded-xl border">
                  <table className="w-full text-sm">
                    <thead className="bg-secondary/60 text-left text-[11px] font-semibold uppercase text-muted-foreground"><tr><th className="px-4 py-2">Name</th><th className="px-4 py-2">ID</th><th className="px-4 py-2">Role</th><th className="px-4 py-2">Email</th><th className="px-4 py-2">Status</th></tr></thead>
                    <tbody className="divide-y">{emps.map(e => { const r = roles.find(x => x.id === e.roleId); return <tr key={e.id} className="text-xs"><td className="px-4 py-2 font-medium">{e.name}</td><td className="px-4 py-2 text-muted-foreground">{e.id}</td><td className="px-4 py-2">{r?.name}</td><td className="px-4 py-2 text-muted-foreground">{e.email}</td><td className="px-4 py-2"><span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${e.status === "active" ? "bg-green-500/15 text-green-600" : e.status === "on_leave" ? "bg-yellow-500/15 text-yellow-600" : "bg-secondary text-muted-foreground"}`}>{e.status}</span></td></tr>; })}</tbody>
                  </table>
                </div>
              </div>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function AttendanceReportDialog({ open, onClose, onDownload }: { open: boolean; onClose: () => void; onDownload: () => void }) {
  const { departments } = useData();
  const [selected, setSelected] = useState<Date>(new Date());
  const dateStr = selected.toISOString().slice(0, 10);

  const data = useMemo(() => {
    return allEmployees.map(e => {
      const records = attendanceForEmployee(e.id);
      const record = records.find(r => r.date === dateStr);
      let status: "present" | "absent" | "leave" | "holiday" = record?.status || "absent";
      if (e.status === "on_leave" && status === "present") status = "leave";
      return { e, status };
    });
  }, [dateStr]);

  const present = data.filter(d => d.status === "present").length;
  const absent = data.filter(d => d.status === "absent").length;
  const leave = data.filter(d => d.status === "leave").length;
  const holiday = data.filter(d => d.status === "holiday").length;
  const coverage = allEmployees.length - holiday > 0 ? Math.round((present / (allEmployees.length - holiday)) * 100) : 0;

  return (
    <Dialog open={open} onOpenChange={o => { if (!o) onClose(); }}>
      <DialogContent className="sm:max-w-5xl max-h-[90vh] overflow-y-auto">
        <ReportHeader title="Attendance Report" onClose={onClose} onDownload={onDownload} />
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[280px_1fr]">
          <div>
            <Calendar mode="single" selected={selected} onSelect={d => d && setSelected(d)} className="mx-auto" />
            <p className="mt-2 text-center text-xs text-muted-foreground">{selected.toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric", year: "numeric" })}</p>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-4 gap-3">
              <Card className="p-3"><div className="text-xs text-muted-foreground">Present</div><div className="flex items-center gap-1 mt-1"><UserCheck className="size-4 text-green-500" /><span className="text-xl font-bold text-green-500">{present}</span></div></Card>
              <Card className="p-3"><div className="text-xs text-muted-foreground">Absent</div><div className="flex items-center gap-1 mt-1"><UserX className="size-4 text-red-500" /><span className="text-xl font-bold text-red-500">{absent}</span></div></Card>
              <Card className="p-3"><div className="text-xs text-muted-foreground">On Leave</div><div className="flex items-center gap-1 mt-1"><PlaneTakeoff className="size-4 text-yellow-500" /><span className="text-xl font-bold text-yellow-500">{leave}</span></div></Card>
              <Card className="p-3"><div className="text-xs text-muted-foreground">Coverage</div><span className="text-xl font-bold">{coverage}%</span></Card>
            </div>

            <div className="overflow-hidden rounded-xl border">
              <table className="w-full text-sm">
                <thead className="bg-secondary/60 text-left text-[11px] font-semibold uppercase text-muted-foreground"><tr><th className="px-4 py-2">Employee</th><th className="px-4 py-2">Dept</th><th className="px-4 py-2">Shift</th><th className="px-4 py-2">Status</th><th className="px-4 py-2">Check-In</th><th className="px-4 py-2">Check-Out</th></tr></thead>
                <tbody className="divide-y">{data.map(({ e, status }) => {
                  const d = departments.find(x => x.id === e.departmentId);
                  const s = shifts.find(x => x.id === e.shiftId);
                  const record = attendanceForEmployee(e.id).find(r => r.date === dateStr);
                  return <tr key={e.id} className={`text-xs transition hover:bg-secondary/40 ${status === "absent" ? "bg-red-500/5" : status === "leave" ? "bg-yellow-500/5" : ""}`}>
                    <td className="px-4 py-2"><div className="flex items-center gap-2"><Avatar className="size-7"><AvatarImage src={e.avatar} /><AvatarFallback>{e.name[0]}</AvatarFallback></Avatar><span className="font-medium">{e.name}</span></div></td>
                    <td className="px-4 py-2 text-muted-foreground">{d?.name}</td>
                    <td className="px-4 py-2"><span className={SHIFT_COLORS[s?.id || ""] || ""}>{SHIFT_ICONS[s?.id || ""]} {s?.name}</span></td>
                    <td className="px-4 py-2"><span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${status === "present" ? "bg-green-500/15 text-green-600" : status === "leave" ? "bg-yellow-500/15 text-yellow-600" : status === "absent" ? "bg-red-500/15 text-red-600" : "bg-secondary text-muted-foreground"}`}>{status}</span></td>
                    <td className="px-4 py-2 font-mono">{record?.checkIn || "—"}</td>
                    <td className="px-4 py-2 font-mono">{record?.checkOut || "—"}</td>
                  </tr>;
                })}</tbody>
              </table>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function PerformanceReportDialog({ open, onClose, onDownload }: { open: boolean; onClose: () => void; onDownload: () => void }) {
  const { employees, departments, roles } = useData();
  const sorted = [...employees].sort((a, b) => b.performance - a.performance);
  return (
    <Dialog open={open} onOpenChange={o => { if (!o) onClose(); }}>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto">
        <ReportHeader title="Performance Report" onClose={onClose} onDownload={onDownload} />
        <div className="overflow-hidden rounded-xl border">
          <table className="w-full text-sm">
            <thead className="bg-secondary/60 text-left text-[11px] font-semibold uppercase text-muted-foreground"><tr><th className="px-4 py-2">#</th><th className="px-4 py-2">Employee</th><th className="px-4 py-2">Dept</th><th className="px-4 py-2">Role</th><th className="px-4 py-2">Score</th><th className="px-4 py-2">Attendance</th><th className="px-4 py-2">Tasks</th></tr></thead>
            <tbody className="divide-y">{sorted.map((e, i) => { const d = departments.find(x => x.id === e.departmentId); const r = roles.find(x => x.id === e.roleId); return <tr key={e.id} className="text-xs"><td className="px-4 py-2 font-bold">{i + 1}</td><td className="px-4 py-2"><div className="flex items-center gap-2"><Avatar className="size-7"><AvatarImage src={e.avatar} /><AvatarFallback>{e.name[0]}</AvatarFallback></Avatar><span className="font-medium">{e.name}</span></div></td><td className="px-4 py-2 text-muted-foreground">{d?.name}</td><td className="px-4 py-2">{r?.name}</td><td className="px-4 py-2"><span className="font-bold">{e.performance}</span></td><td className="px-4 py-2">{e.attendance}%</td><td className="px-4 py-2">{e.taskCompletion}%</td></tr>; })}</tbody>
          </table>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ShiftReportDialog({ open, onClose, onDownload }: { open: boolean; onClose: () => void; onDownload: () => void }) {
  const { employees, departments } = useData();
  return (
    <Dialog open={open} onOpenChange={o => { if (!o) onClose(); }}>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto">
        <ReportHeader title="Shift Coverage Report" onClose={onClose} onDownload={onDownload} />
        <div className="space-y-4">{shifts.map(s => {
          const emps = employees.filter(e => e.shiftId === s.id);
          const prod = 78 + (emps.length % 18);
          const grouped = new Map<string, typeof emps>();
          emps.forEach(e => { if (!grouped.has(e.departmentId)) grouped.set(e.departmentId, []); grouped.get(e.departmentId)!.push(e); });
          return <div key={s.id} className="overflow-hidden rounded-xl border">
            <div className="gradient-navy px-4 py-3 text-white"><h3 className="font-display font-bold">{s.name} ({s.start} – {s.end})</h3><p className="text-xs text-white/70">{emps.length} employees · {prod}% productivity</p></div>
            <table className="w-full text-sm">
              <thead className="bg-secondary/60 text-left text-[11px] font-semibold uppercase text-muted-foreground"><tr><th className="px-4 py-2">Department</th><th className="px-4 py-2">Headcount</th><th className="px-4 py-2">Employees</th></tr></thead>
              <tbody className="divide-y">{[...grouped.entries()].map(([deptId, deptEmps]) => { const d = departments.find(x => x.id === deptId); return <tr key={deptId} className="text-xs"><td className="px-4 py-2 font-medium">{d?.name || deptId}</td><td className="px-4 py-2">{deptEmps.length}</td><td className="px-4 py-2"><div className="flex flex-wrap gap-1">{deptEmps.slice(0, 8).map(e => <span key={e.id} className="rounded-md bg-secondary/60 px-2 py-0.5">{e.name}</span>)}</div></td></tr>; })}</tbody>
            </table>
          </div>;
        })}</div>
      </DialogContent>
    </Dialog>
  );
}

function DeptPerfReportDialog({ open, onClose, onDownload }: { open: boolean; onClose: () => void; onDownload: () => void }) {
  const { employees, departments } = useData();
  return (
    <Dialog open={open} onOpenChange={o => { if (!o) onClose(); }}>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto">
        <ReportHeader title="Department Performance" onClose={onClose} onDownload={onDownload} />
        <div className="overflow-hidden rounded-xl border">
          <table className="w-full text-sm">
            <thead className="bg-secondary/60 text-left text-[11px] font-semibold uppercase text-muted-foreground"><tr><th className="px-4 py-2">Department</th><th className="px-4 py-2">Head</th><th className="px-4 py-2">Headcount</th><th className="px-4 py-2">Avg Attendance</th><th className="px-4 py-2">Avg Performance</th></tr></thead>
            <tbody className="divide-y">{departments.map(d => {
              const emps = employees.filter(e => e.departmentId === d.id);
              const avgAtt = emps.length ? Math.round(emps.reduce((a, e) => a + e.attendance, 0) / emps.length) : 0;
              const avgPerf = emps.length ? Math.round(emps.reduce((a, e) => a + e.performance, 0) / emps.length) : 0;
              return <tr key={d.id} className="text-xs"><td className="px-4 py-2"><div className="flex items-center gap-2"><div className="size-2.5 rounded-full" style={{ background: d.color }} /><span className="font-medium">{d.name}</span></div></td><td className="px-4 py-2">{d.head}</td><td className="px-4 py-2">{emps.length}</td><td className="px-4 py-2">{avgAtt}%</td><td className="px-4 py-2 font-bold">{avgPerf}</td></tr>;
            })}</tbody>
          </table>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ProductivityReportDialog({ open, onClose, onDownload }: { open: boolean; onClose: () => void; onDownload: () => void }) {
  const { monthlyTrend } = useData() as any;
  const data = monthlyTrend || [
    { m: "Jan", productivity: 72, attendance: 88 }, { m: "Feb", productivity: 75, attendance: 86 }, { m: "Mar", productivity: 78, attendance: 89 }, { m: "Apr", productivity: 81, attendance: 91 }, { m: "May", productivity: 79, attendance: 90 }, { m: "Jun", productivity: 84, attendance: 92 }, { m: "Jul", productivity: 86, attendance: 93 }, { m: "Aug", productivity: 88, attendance: 94 }, { m: "Sep", productivity: 87, attendance: 92 }, { m: "Oct", productivity: 91, attendance: 95 }, { m: "Nov", productivity: 93, attendance: 96 }, { m: "Dec", productivity: 95, attendance: 97 },
  ];
  return (
    <Dialog open={open} onOpenChange={o => { if (!o) onClose(); }}>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto">
        <ReportHeader title="Productivity Trends" onClose={onClose} onDownload={onDownload} />
        <div className="overflow-hidden rounded-xl border">
          <table className="w-full text-sm">
            <thead className="bg-secondary/60 text-left text-[11px] font-semibold uppercase text-muted-foreground"><tr><th className="px-4 py-2">Month</th><th className="px-4 py-2">Productivity</th><th className="px-4 py-2">Attendance</th><th className="px-4 py-2">Change</th></tr></thead>
            <tbody className="divide-y">{data.map((d: any, i: number) => {
              const prev = i > 0 ? data[i - 1].productivity : d.productivity;
              const change = d.productivity - prev;
              return <tr key={d.m} className="text-xs"><td className="px-4 py-2 font-medium">{d.m}</td><td className="px-4 py-2"><div className="flex items-center gap-2"><div className="h-1.5 w-24 overflow-hidden rounded-full bg-secondary"><div className="h-full rounded-full gradient-accent" style={{ width: `${d.productivity}%` }} /></div><span>{d.productivity}%</span></div></td><td className="px-4 py-2">{d.attendance}%</td><td className="px-4 py-2"><span className={`font-bold ${change >= 0 ? "text-green-600" : "text-red-600"}`}>{change >= 0 ? "+" : ""}{change}%</span></td></tr>;
            })}</tbody>
          </table>
        </div>
      </DialogContent>
    </Dialog>
  );
}
