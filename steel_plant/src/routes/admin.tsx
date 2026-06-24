import { createFileRoute, redirect } from "@tanstack/react-router";
import { PortalShell, type NavItem } from "@/components/erp/portal-shell";
import {
  LayoutDashboard, Users, Building2, Clock,
  CheckSquare, CalendarCheck, BarChart3, FileText,
} from "lucide-react";

const items: NavItem[] = [
  { to: "/admin", label: "Dashboard", icon: <LayoutDashboard className="size-4" /> },
  { to: "/admin/employees", label: "Employees", icon: <Users className="size-4" /> },
  { to: "/admin/departments", label: "Departments", icon: <Building2 className="size-4" /> },
  { to: "/admin/shifts", label: "Shifts", icon: <Clock className="size-4" /> },
  { to: "/admin/tasks", label: "Tasks", icon: <CheckSquare className="size-4" /> },
  { to: "/admin/attendance", label: "Attendance", icon: <CalendarCheck className="size-4" /> },
  { to: "/admin/performance", label: "Performance", icon: <BarChart3 className="size-4" /> },
  { to: "/admin/reports", label: "Reports", icon: <FileText className="size-4" /> },
];

export const Route = createFileRoute("/admin")({
  beforeLoad: () => {
    if (typeof window === "undefined") return;
    try {
      const raw = localStorage.getItem("nexora.auth");
      if (!raw) throw redirect({ to: "/login" });
      const u = JSON.parse(raw);
      if (u.role !== "admin") throw redirect({ to: "/employee" });
    } catch (e) {
      if ((e as { isRedirect?: boolean }).isRedirect) throw e;
    }
  },
  component: () => <PortalShell brand="Vizag Steel Works" subtitle="Admin Portal" items={items} />,
});
