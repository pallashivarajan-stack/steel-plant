import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { H as CalendarCheck, M as Clock, O as FileText, Q as ChartColumn, T as LayoutDashboard, U as Building2, X as SquareCheckBig, n as Users } from "../_libs/lucide-react.mjs";
import { r as PortalShell } from "./portal-shell-LK33fMg2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-56hakbZC.js
var import_jsx_runtime = require_jsx_runtime();
var items = [
	{
		to: "/admin",
		label: "Dashboard",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutDashboard, { className: "size-4" })
	},
	{
		to: "/admin/employees",
		label: "Employees",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-4" })
	},
	{
		to: "/admin/departments",
		label: "Departments",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "size-4" })
	},
	{
		to: "/admin/shifts",
		label: "Shifts",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-4" })
	},
	{
		to: "/admin/tasks",
		label: "Tasks",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquareCheckBig, { className: "size-4" })
	},
	{
		to: "/admin/attendance",
		label: "Attendance",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarCheck, { className: "size-4" })
	},
	{
		to: "/admin/performance",
		label: "Performance",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "size-4" })
	},
	{
		to: "/admin/reports",
		label: "Reports",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-4" })
	}
];
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PortalShell, {
	brand: "Vizag Steel Works",
	subtitle: "Admin Portal",
	items
});
//#endregion
export { SplitComponent as component };
