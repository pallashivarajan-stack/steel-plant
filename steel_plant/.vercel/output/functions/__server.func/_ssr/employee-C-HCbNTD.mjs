import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { H as CalendarCheck, M as Clock, Q as ChartColumn, T as LayoutDashboard, U as Building2, X as SquareCheckBig } from "../_libs/lucide-react.mjs";
import { r as PortalShell } from "./portal-shell-LK33fMg2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/employee-C-HCbNTD.js
var import_jsx_runtime = require_jsx_runtime();
var items = [
	{
		to: "/employee",
		label: "Dashboard",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutDashboard, { className: "size-4" })
	},
	{
		to: "/employee/tasks",
		label: "My Tasks",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquareCheckBig, { className: "size-4" })
	},
	{
		to: "/employee/department",
		label: "My Department",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "size-4" })
	},
	{
		to: "/employee/shift",
		label: "Role & Shift",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-4" })
	},
	{
		to: "/employee/attendance",
		label: "My Attendance",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarCheck, { className: "size-4" })
	},
	{
		to: "/employee/performance",
		label: "My Performance",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "size-4" })
	}
];
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PortalShell, {
	brand: "Vizag Steel Works",
	subtitle: "Employee Portal",
	items
});
//#endregion
export { SplitComponent as component };
