import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { n as useAuth } from "./auth-aqe3FyN-.mjs";
import { r as cn } from "./button-CCQEfgNs.mjs";
import { V as CalendarDays, i as UserCheck, r as UserX, y as PlaneTakeoff } from "../_libs/lucide-react.mjs";
import { n as PageHeader } from "./portal-shell-LK33fMg2.mjs";
import { n as attendanceForEmployee } from "./erp-data-0Io2E6D-.mjs";
import { t as StatCard } from "./stat-card-BxhzUvlv.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/employee.attendance-eQBuw8mC.js
var import_jsx_runtime = require_jsx_runtime();
function AttPage() {
	const { user } = useAuth();
	const records = attendanceForEmployee(user.id);
	const present = records.filter((r) => r.status === "present").length;
	const absent = records.filter((r) => r.status === "absent").length;
	const leave = records.filter((r) => r.status === "leave").length;
	const holiday = records.filter((r) => r.status === "holiday").length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 animate-fade-up",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "My Attendance",
				subtitle: "Last 30 days"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-4 md:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Present",
						value: present,
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "size-5" }),
						accent: "green"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Absent",
						value: absent,
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserX, { className: "size-5" }),
						accent: "orange",
						trend: "down"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Leave",
						value: leave,
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlaneTakeoff, { className: "size-5" }),
						accent: "violet",
						trend: "flat"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Holidays",
						value: holiday,
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "size-5" }),
						accent: "navy",
						trend: "flat"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border bg-card p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-4 flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-base font-bold",
						children: "Calendar"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Color-coded daily status"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-3 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {
								color: "bg-[oklch(0.68_0.16_152)]",
								label: "Present"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {
								color: "bg-destructive",
								label: "Absent"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {
								color: "bg-[oklch(0.82_0.16_80)]",
								label: "Leave"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {
								color: "bg-[oklch(0.62_0.18_258)]",
								label: "Holiday"
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-7 gap-2 sm:grid-cols-10",
					children: records.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: cn("aspect-square rounded-lg text-center text-[10px] font-bold uppercase tracking-wider text-white shadow-sm", r.status === "present" && "bg-[oklch(0.68_0.16_152)]", r.status === "absent" && "bg-destructive", r.status === "leave" && "bg-[oklch(0.82_0.16_80)] text-[oklch(0.2_0.04_60)]", r.status === "holiday" && "bg-[oklch(0.62_0.18_258)]"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid h-full place-items-center",
							children: new Date(r.date).getDate()
						})
					}, r.id))
				})]
			})
		]
	});
}
function Legend({ color, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-flex items-center gap-1.5 text-muted-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("size-3 rounded-full", color) }),
			" ",
			label
		]
	});
}
//#endregion
export { AttPage as component };
