import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { t as Button } from "./button-CCQEfgNs.mjs";
import { n as AvatarFallback, r as AvatarImage, t as Avatar } from "./avatar-FlkOxNL0.mjs";
import { B as Calendar, M as Clock, _ as Plus, b as Moon, d as Sunset, f as Sunrise, u as Sun } from "../_libs/lucide-react.mjs";
import { n as PageHeader } from "./portal-shell-LK33fMg2.mjs";
import { n as useData } from "./data-context-BZ3c-BuD.mjs";
import { t as Badge } from "./badge-Bt-nVIZo.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.tasks-BsCh6cWk.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SHIFT_ICONS = {
	s1: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sunrise, { className: "size-4" }),
	s2: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "size-4" }),
	s3: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sunset, { className: "size-4" }),
	s4: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "size-4" })
};
var STATUS_STYLES = {
	upcoming: {
		label: "Upcoming",
		bg: "bg-[oklch(0.62_0.18_258)]"
	},
	in_progress: {
		label: "In Progress",
		bg: "bg-[oklch(0.74_0.17_52)]"
	},
	under_review: {
		label: "Review",
		bg: "bg-[oklch(0.62_0.18_295)]"
	},
	completed: {
		label: "Done",
		bg: "bg-[oklch(0.55_0.14_152)]"
	},
	overdue: {
		label: "Overdue",
		bg: "bg-[oklch(0.6_0.22_25)]"
	},
	reassigned: {
		label: "Reassign",
		bg: "bg-[oklch(0.65_0.12_260)]"
	}
};
function TasksPage() {
	const { tasks, employees, departments, shifts, roles } = useData();
	const grouped = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		shifts.forEach((s) => {
			const deptMap = /* @__PURE__ */ new Map();
			tasks.filter((t) => t.shiftId === s.id).forEach((t) => {
				if (!deptMap.has(t.departmentId)) deptMap.set(t.departmentId, []);
				deptMap.get(t.departmentId).push(t);
			});
			if (deptMap.size) map.set(s.id, deptMap);
		});
		return map;
	}, [tasks, shifts]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 animate-fade-up",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Task Management",
			subtitle: "Shift-wise · department-wise · live status",
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				className: "rounded-xl gradient-accent text-[oklch(0.16_0.04_255)] font-bold shadow-luxe",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-1.5 size-4" }), " New Task"]
			})
		}), shifts.map((s) => {
			const deptMap = grouped.get(s.id);
			if (!deptMap) return null;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border bg-card overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "gradient-navy flex items-center gap-3 px-5 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid size-9 place-items-center rounded-lg bg-white/15 backdrop-blur",
						children: SHIFT_ICONS[s.id]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-lg font-bold text-white",
						children: [
							s.name,
							" · ",
							s.start,
							" – ",
							s.end
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-white/70",
						children: [
							deptMap.size,
							" departments · ",
							[...deptMap.values()].reduce((a, t) => a + t.length, 0),
							" tasks"
						]
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y",
					children: [...deptMap.entries()].map(([deptId, deptTasks]) => {
						const dept = departments.find((d) => d.id === deptId);
						const sorted = [...deptTasks].sort((a, b) => {
							const order = [
								"overdue",
								"in_progress",
								"upcoming",
								"under_review",
								"reassigned",
								"completed"
							];
							return order.indexOf(a.status) - order.indexOf(b.status);
						});
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-5 py-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 mb-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "size-2.5 rounded-full",
										style: { background: dept?.color || "oklch(0.5 0 0)" }
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-sm font-bold",
										children: dept?.name || deptId
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs text-muted-foreground",
										children: [
											"· ",
											deptTasks.length,
											" tasks"
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "overflow-x-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "w-full text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
										className: "text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "pr-4 py-2",
												children: "Task"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-4 py-2",
												children: "Assignee"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-4 py-2",
												children: "Status"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-4 py-2",
												children: "Priority"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-4 py-2",
												children: "Due"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-4 py-2 text-right",
												children: "Est."
											})
										] })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
										className: "divide-y",
										children: sorted.map((t) => {
											const e = employees.find((x) => x.id === t.assigneeId);
											const role = e ? roles.find((r) => r.id === e.roleId) : null;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												className: "transition hover:bg-secondary/40",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "pr-4 py-2.5",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-semibold text-sm",
															children: t.title
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "block text-[10px] font-mono text-muted-foreground",
															children: t.id
														})] })
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "px-4 py-2.5",
														children: e && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Avatar, {
																className: "size-7",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarImage, { src: e.avatar }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFallback, { children: e.name[0] })]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-xs font-semibold",
																children: e.name
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-[10px] text-muted-foreground",
																children: role?.name || "—"
															})] })]
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "px-4 py-2.5",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: `inline-block rounded-full px-2 py-0.5 text-[10px] font-bold text-white ${STATUS_STYLES[t.status]?.bg || "bg-secondary"}`,
															children: STATUS_STYLES[t.status]?.label || t.status
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "px-4 py-2.5",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriorityDot, { p: t.priority })
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "px-4 py-2.5",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-1 text-xs text-muted-foreground",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "size-3" }), new Date(t.dueDate).toLocaleDateString(void 0, {
																month: "short",
																day: "numeric"
															})]
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "px-4 py-2.5 text-right",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "flex items-center justify-end gap-1 text-xs text-muted-foreground",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-3" }),
																" ",
																t.estHours,
																"h"
															]
														})
													})
												]
											}, t.id);
										})
									})]
								})
							})]
						}, deptId);
					})
				})]
			}, s.id);
		})]
	});
}
function PriorityDot({ p }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		variant: "outline",
		className: "border-0 bg-transparent p-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `size-2 rounded-full ${{
			low: "bg-muted-foreground",
			medium: "bg-[oklch(0.7_0.14_220)]",
			high: "bg-[oklch(0.78_0.17_55)]",
			critical: "bg-destructive"
		}[p]}` })
	});
}
//#endregion
export { TasksPage as component };
