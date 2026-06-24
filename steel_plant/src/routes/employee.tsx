import { createFileRoute, redirect } from "@tanstack/react-router";
import { PortalShell, type NavItem } from "@/components/erp/portal-shell";
import {
  LayoutDashboard,
  CheckSquare,
  Building2,
  Clock,
  CalendarCheck,
  BarChart3,
} from "lucide-react";

const items: NavItem[] = [
  { to: "/employee", label: "Dashboard", icon: <LayoutDashboard className="size-4" /> },
  { to: "/employee/tasks", label: "My Tasks", icon: <CheckSquare className="size-4" /> },
  { to: "/employee/department", label: "My Department", icon: <Building2 className="size-4" /> },
  { to: "/employee/shift", label: "Role & Shift", icon: <Clock className="size-4" /> },
  {
    to: "/employee/attendance",
    label: "My Attendance",
    icon: <CalendarCheck className="size-4" />,
  },
  { to: "/employee/performance", label: "My Performance", icon: <BarChart3 className="size-4" /> },
];

export const Route = createFileRoute("/employee")({
  beforeLoad: () => {
    if (typeof window === "undefined") return;
    try {
      const raw = localStorage.getItem("nexora.auth");
      if (!raw) throw redirect({ to: "/login" });
    } catch (e) {
      if ((e as { isRedirect?: boolean }).isRedirect) throw e;
    }
  },
  component: () => (
    <PortalShell brand="Vizag Steel Works" subtitle="Employee Portal" items={items} />
  ),
});
