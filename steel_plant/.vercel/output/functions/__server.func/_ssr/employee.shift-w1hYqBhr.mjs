import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { n as useAuth } from "./auth-aqe3FyN-.mjs";
import { M as Clock, W as Briefcase, Z as CircleCheck } from "../_libs/lucide-react.mjs";
import { n as PageHeader } from "./portal-shell-LK33fMg2.mjs";
import { c as getRole, l as getShift, s as getEmployee } from "./erp-data-0Io2E6D-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/employee.shift-w1hYqBhr.js
var import_jsx_runtime = require_jsx_runtime();
var RESPONSIBILITIES = [
	"Deliver assigned tasks within target hours",
	"Coordinate handoffs with previous and next shift",
	"Maintain quality standards and documentation",
	"Escalate blockers to the shift lead promptly",
	"Mentor junior associates during overlap windows"
];
var HISTORY = [
	{
		period: "Aug 2024 → present",
		shift: "Day Shift",
		note: "Reassigned for ops alignment"
	},
	{
		period: "Feb 2024 → Jul 2024",
		shift: "Morning Shift",
		note: "Promoted to senior tier"
	},
	{
		period: "Sep 2023 → Jan 2024",
		shift: "Evening Shift",
		note: "Joined Engineering"
	}
];
function ShiftPage() {
	const { user } = useAuth();
	const e = getEmployee(user.id);
	const r = getRole(e.roleId);
	const s = getShift(e.shiftId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 animate-fade-up",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "My Role & Shift",
			subtitle: "Your authority, hours and history"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-1 gap-4 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border bg-card p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid size-12 place-items-center rounded-xl gradient-navy text-white",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { className: "size-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg font-bold",
							children: r.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: ["Authority level ", r.level]
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "mt-6 text-xs font-bold uppercase tracking-wider text-muted-foreground",
						children: "Responsibilities"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 space-y-2",
						children: RESPONSIBILITIES.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-start gap-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mt-0.5 size-4 shrink-0 text-[oklch(0.55_0.14_152)]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: r })]
						}, r))
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border bg-card p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid size-12 place-items-center rounded-xl gradient-accent text-[oklch(0.16_0.04_255)]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg font-bold",
							children: s.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								s.start,
								" → ",
								s.end
							]
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "mt-6 text-xs font-bold uppercase tracking-wider text-muted-foreground",
						children: "Shift History"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "mt-3 space-y-3 border-l pl-4",
						children: HISTORY.map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "relative",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -left-[22px] top-1.5 size-2 rounded-full gradient-accent" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm font-semibold",
									children: h.shift
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs text-muted-foreground",
									children: [
										h.period,
										" · ",
										h.note
									]
								})
							]
						}, i))
					})
				]
			})]
		})]
	});
}
//#endregion
export { ShiftPage as component };
