// Mock workforce data for the ERP
export type EmployeeStatus = "active" | "on_leave" | "inactive";
export type TaskStatus = "upcoming" | "in_progress" | "under_review" | "completed" | "reassigned" | "overdue";
export type AttendanceStatus = "present" | "absent" | "leave" | "holiday";

export interface Department { id: string; name: string; head: string; color: string }
export interface Role { id: string; name: string; level: string }
export interface Shift { id: string; name: string; start: string; end: string; type: string }
export interface Employee {
  id: string; name: string; email: string; phone: string;
  departmentId: string; roleId: string; shiftId: string;
  manager: string; joinedAt: string; status: EmployeeStatus;
  avatar: string; attendance: number; performance: number; taskCompletion: number;
}
export interface Task {
  id: string; title: string; description: string;
  priority: "low" | "medium" | "high" | "critical";
  departmentId: string; assigneeId: string; shiftId: string;
  dueDate: string; estHours: number; status: TaskStatus; progress: number;
}
export interface AttendanceRecord { id: string; employeeId: string; date: string; status: AttendanceStatus; checkIn?: string; checkOut?: string }

export const departments: Department[] = [
  { id: "d1", name: "Blast Furnace Operations", head: "Aarav Mehta", color: "oklch(0.7 0.19 45)" },
  { id: "d2", name: "Steel Melting Shop", head: "Priya Sharma", color: "oklch(0.74 0.17 52)" },
  { id: "d3", name: "Rolling Mills", head: "Rohan Iyer", color: "oklch(0.62 0.18 258)" },
  { id: "d4", name: "Coke Ovens & Byproducts", head: "Ananya Singh", color: "oklch(0.55 0.16 35)" },
  { id: "d5", name: "Quality Assurance", head: "Vikram Patel", color: "oklch(0.68 0.16 152)" },
  { id: "d6", name: "Plant Maintenance", head: "Neha Kapoor", color: "oklch(0.66 0.15 25)" },
  { id: "d7", name: "Logistics & Dispatch", head: "Arjun Nair", color: "oklch(0.71 0.14 200)" },
  { id: "d8", name: "Safety & Compliance", head: "Kavya Reddy", color: "oklch(0.64 0.18 320)" },
];

export const roles: Role[] = [
  { id: "r1", name: "Plant Director", level: "L1" },
  { id: "r2", name: "Operations Manager", level: "L2" },
  { id: "r3", name: "Shift In-Charge", level: "L3" },
  { id: "r4", name: "Senior Metallurgist", level: "L4" },
  { id: "r5", name: "Furnace Engineer", level: "L4" },
  { id: "r6", name: "Rolling Mill Operator", level: "L5" },
  { id: "r7", name: "Quality Inspector", level: "L5" },
  { id: "r8", name: "Safety Officer", level: "L5" },
  { id: "r9", name: "Maintenance Technician", level: "L5" },
  { id: "r10", name: "Apprentice Trainee", level: "L6" },
];

export const shifts: Shift[] = [
  { id: "s1", name: "Shift A", start: "06:00", end: "14:00", type: "morning" },
  { id: "s2", name: "Shift B", start: "14:00", end: "22:00", type: "evening" },
  { id: "s3", name: "Shift C", start: "22:00", end: "06:00", type: "night" },
];

const firstNames = ["Aarav","Vivaan","Aditya","Vihaan","Arjun","Sai","Reyansh","Krishna","Ishaan","Shaurya","Atharv","Advik","Pranav","Ananya","Pari","Diya","Myra","Sara","Anika","Navya","Kiara","Ira","Riya","Nisha","Tara"];
const lastNames = ["Sharma","Verma","Iyer","Mehta","Patel","Kapoor","Singh","Khanna","Reddy","Nair"];

function rand<T>(arr: T[], i: number): T { return arr[i % arr.length]; }

const allDeptIds = departments.map(d => d.id);
const allShiftIds = shifts.map(s => s.id);
export const employees: Employee[] = Array.from({ length: 25 }, (_, i) => {
  const fn = rand(firstNames, i * 7 + 3);
  const ln = rand(lastNames, i * 11 + 1);
  const shiftIdx = i % 3;
  const deptIdx = (Math.floor(i / 3) * 3 + shiftIdx) % allDeptIds.length;
  const dept = allDeptIds[deptIdx];
  const role = i < 6 ? roles[1].id : rand(roles.slice(2), i).id;
  const shift = allShiftIds[shiftIdx];
  const attendance = 78 + ((i * 13) % 22);
  const perf = 70 + ((i * 17) % 28);
  const tc = 65 + ((i * 19) % 33);
  return {
    id: `EMP-${(1000 + i + 1).toString()}`,
    name: `${fn} ${ln}`,
    email: `${fn.toLowerCase()}.${ln.toLowerCase()}@nexora.io`,
    phone: `+91 9${(100000000 + i * 1234567).toString().slice(0, 9)}`,
    departmentId: dept,
    roleId: role,
    shiftId: shift,
    manager: i < 6 ? "—" : `EMP-${1000 + (i % 6) + 1}`,
    joinedAt: new Date(2022, (i * 3) % 12, ((i * 5) % 27) + 1).toISOString().slice(0, 10),
    status: i % 13 === 0 ? "on_leave" : i % 19 === 0 ? "inactive" : "active",
    avatar: `https://i.pravatar.cc/120?img=${(i % 70) + 1}`,
    attendance,
    performance: perf,
    taskCompletion: tc,
  };
});

const taskTitles = [
  "Blast Furnace #2 tap-hole inspection","Hot strip mill calibration","Coke oven battery heat audit",
  "Continuous caster mold change","Slab yard inventory reconciliation","Crane gantry preventive maintenance",
  "Quarterly metallurgical lab review","Refractory lining replacement – BF1","Iron ore stockpile audit – Zone A",
  "Roughing mill roll change","Reheating furnace burner tuning","New hire safety induction batch 12",
  "Investigate cooling tower pressure drop","Dispatch TMT bars to railway siding","Update SOP for ladle handling",
  "Conduct fire drill – SMS bay","Commission new oxygen lance","ISO 9001 documentation review",
  "Resolve P1 incident – conveyor 7","Plan annual shutdown maintenance",
];

export const tasks: Task[] = Array.from({ length: 32 }, (_, i) => {
  const e = employees[(i * 3) % employees.length];
  const statuses: TaskStatus[] = ["upcoming","in_progress","in_progress","under_review","completed","completed","reassigned","overdue"];
  const status = statuses[i % statuses.length];
  const progress = status === "completed" ? 100 : status === "under_review" ? 85 : status === "in_progress" ? 35 + (i % 50) : status === "overdue" ? 60 : status === "reassigned" ? 20 : 0;
  const due = new Date(); due.setDate(due.getDate() + ((i % 21) - 7));
  return {
    id: `TSK-${(2000 + i).toString()}`,
    title: rand(taskTitles, i),
    description: "Coordinate with stakeholders, document the change, and ship before the cutoff window.",
    priority: (["low","medium","high","critical"] as const)[i % 4],
    departmentId: e.departmentId,
    assigneeId: e.id,
    shiftId: e.shiftId,
    dueDate: due.toISOString().slice(0, 10),
    estHours: 2 + ((i * 3) % 22),
    status,
    progress,
  };
});

export function getEmployee(id: string) { return employees.find(e => e.id === id); }
export function getDepartment(id: string) { return departments.find(d => d.id === id); }
export function getRole(id: string) { return roles.find(r => r.id === id); }
export function getShift(id: string) { return shifts.find(s => s.id === id); }

// Demo "current" employee for employee portal
export const currentEmployee = employees[2];

// Attendance synthetic 30-day
export function attendanceForEmployee(empId: string): AttendanceRecord[] {
  const out: AttendanceRecord[] = [];
  const today = new Date();
  for (let i = 0; i < 30; i++) {
    const d = new Date(today); d.setDate(today.getDate() - i);
    const day = d.getDay();
    let status: AttendanceStatus = "present";
    if (day === 0) status = "holiday";
    else if (i % 11 === 0) status = "leave";
    else if (i % 17 === 0) status = "absent";
    out.push({
      id: `${empId}-${i}`,
      employeeId: empId,
      date: d.toISOString().slice(0, 10),
      status,
      checkIn: status === "present" ? "09:04" : undefined,
      checkOut: status === "present" ? "18:12" : undefined,
    });
  }
  return out.reverse();
}

// Aggregates
export const stats = (() => {
  const today = new Date().toISOString().slice(0, 10);
  const todayRecords = employees.map((e, i) => {
    if (e.status === "on_leave") return "leave" as const;
    if (i % 12 === 0) return "absent" as const;
    return "present" as const;
  });
  return {
    totalEmployees: employees.length,
    totalDepartments: departments.length,
    totalRoles: roles.length,
    activeShifts: shifts.length,
    presentToday: todayRecords.filter(s => s === "present").length,
    absentToday: todayRecords.filter(s => s === "absent").length,
    onLeave: todayRecords.filter(s => s === "leave").length,
    totalTasks: tasks.length,
    inProgress: tasks.filter(t => t.status === "in_progress").length,
    completed: tasks.filter(t => t.status === "completed").length,
    overdue: tasks.filter(t => t.status === "overdue").length,
    today,
  };
})();

export const monthlyTrend = [
  { m: "Jan", productivity: 72, attendance: 88 },
  { m: "Feb", productivity: 75, attendance: 86 },
  { m: "Mar", productivity: 78, attendance: 89 },
  { m: "Apr", productivity: 81, attendance: 91 },
  { m: "May", productivity: 79, attendance: 90 },
  { m: "Jun", productivity: 84, attendance: 92 },
  { m: "Jul", productivity: 86, attendance: 93 },
  { m: "Aug", productivity: 88, attendance: 94 },
  { m: "Sep", productivity: 87, attendance: 92 },
  { m: "Oct", productivity: 91, attendance: 95 },
  { m: "Nov", productivity: 93, attendance: 96 },
  { m: "Dec", productivity: 95, attendance: 97 },
];

export const departmentPerformance = departments.map((d, i) => ({
  name: d.name,
  productivity: 72 + ((i * 7) % 25),
  attendance: 85 + ((i * 3) % 12),
  headcount: employees.filter(e => e.departmentId === d.id).length,
}));

export const activities = [
  { id: 1, who: "Aarav Mehta", action: "completed task", target: "Refactor billing service", time: "12m ago" },
  { id: 2, who: "Priya Sharma", action: "approved leave for", target: "Karan Iyer", time: "47m ago" },
  { id: 3, who: "System", action: "auto-reassigned", target: "Inventory audit – Zone A", time: "1h ago" },
  { id: 4, who: "Rohan Iyer", action: "onboarded", target: "3 new employees", time: "2h ago" },
  { id: 5, who: "Ananya Singh", action: "published report", target: "Q4 marketing rollout", time: "3h ago" },
  { id: 6, who: "Vikram Patel", action: "created shift", target: "Night Shift – Ops", time: "5h ago" },
];
