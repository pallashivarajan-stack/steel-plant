import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { n as useAuth } from "./auth-aqe3FyN-.mjs";
import { r as cn, t as Button } from "./button-CCQEfgNs.mjs";
import { B as Calendar, M as Clock, a as Upload, h as Send, v as Play } from "../_libs/lucide-react.mjs";
import { n as PageHeader } from "./portal-shell-LK33fMg2.mjs";
import { m as tasks } from "./erp-data-0Io2E6D-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/employee.tasks-W_rpF0mR.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TABS = [
	{
		key: "all",
		label: "All"
	},
	{
		key: "upcoming",
		label: "Upcoming"
	},
	{
		key: "in_progress",
		label: "Active"
	},
	{
		key: "completed",
		label: "Completed"
	},
	{
		key: "reassigned",
		label: "Reassigned"
	}
];
function TasksPage() {
	const { user } = useAuth();
	const [tab, setTab] = (0, import_react.useState)("all");
	const mine = tasks.filter((t) => t.assigneeId === user.id);
	const list = tab === "all" ? mine : mine.filter((t) => t.status === tab);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 animate-fade-up",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "My Tasks",
				subtitle: `${mine.length} assigned tasks`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: TABS.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setTab(t.key),
					className: cn("rounded-full border px-4 py-1.5 text-xs font-semibold transition", tab === t.key ? "border-accent bg-accent text-[oklch(0.16_0.04_255)]" : "bg-card text-muted-foreground hover:text-foreground"),
					children: t.label
				}, t.key))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3",
				children: list.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border bg-card p-5 transition hover:shadow-luxe",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: cn("rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider", t.priority === "critical" ? "bg-destructive/15 text-destructive" : t.priority === "high" ? "bg-[oklch(0.78_0.17_55)]/15 text-[oklch(0.55_0.17_45)]" : t.priority === "medium" ? "bg-[oklch(0.7_0.14_220)]/15 text-[oklch(0.45_0.14_230)]" : "bg-secondary text-muted-foreground"),
								children: t.priority
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-bold uppercase tracking-wider text-muted-foreground",
								children: t.status.replace("_", " ")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-3 font-display text-base font-bold",
							children: t.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 line-clamp-2 text-xs text-muted-foreground",
							children: t.description
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex items-center gap-3 text-xs text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "size-3" }),
									" ",
									new Date(t.dueDate).toLocaleDateString(void 0, {
										month: "short",
										day: "numeric"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-3" }),
									" ",
									t.estHours,
									"h"
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: "Progress"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-bold",
									children: [t.progress, "%"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 h-1.5 overflow-hidden rounded-full bg-secondary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full rounded-full gradient-accent",
									style: { width: `${t.progress}%` }
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									className: "rounded-lg gradient-accent text-[oklch(0.16_0.04_255)] font-bold hover:opacity-95",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "mr-1 size-3" }), " Start"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: "outline",
									className: "rounded-lg",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "mr-1 size-3" }), " Upload"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: "outline",
									className: "rounded-lg",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "mr-1 size-3" }), " Submit"]
								})
							]
						})
					]
				}, t.id))
			})
		]
	});
}
//#endregion
export { TasksPage as component };
