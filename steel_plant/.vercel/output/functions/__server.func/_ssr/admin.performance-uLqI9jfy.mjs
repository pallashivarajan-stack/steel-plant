import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { n as AvatarFallback, r as AvatarImage, t as Avatar } from "./avatar-FlkOxNL0.mjs";
import { n as PageHeader } from "./portal-shell-LK33fMg2.mjs";
import { a as employees, i as departments, r as departmentPerformance, u as monthlyTrend } from "./erp-data-0Io2E6D-.mjs";
import { a as LineChart, f as Radar, g as PolarGrid, h as PolarRadiusAxis, l as Line, m as PolarAngleAxis, n as RadarChart, o as YAxis, s as XAxis, u as CartesianGrid, v as ResponsiveContainer, y as Tooltip } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.performance-uLqI9jfy.js
var import_jsx_runtime = require_jsx_runtime();
function PerfPage() {
	const top = [...employees].sort((a, b) => b.performance - a.performance).slice(0, 8);
	const radar = departmentPerformance.map((d) => ({
		subject: d.name,
		A: d.productivity,
		B: d.attendance
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 animate-fade-up",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Performance",
				subtitle: "Rate productivity, quality, attendance and teamwork"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 gap-4 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border bg-card p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-base font-bold",
							children: "Productivity Trend"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "12-month rolling"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
								width: "100%",
								height: 280,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
									data: monthlyTrend,
									margin: {
										left: -10,
										right: 8
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
											strokeDasharray: "3 3",
											stroke: "var(--color-border)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
											dataKey: "m",
											stroke: "var(--color-muted-foreground)",
											fontSize: 12
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
											stroke: "var(--color-muted-foreground)",
											fontSize: 12
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
											background: "var(--color-card)",
											border: "1px solid var(--color-border)",
											borderRadius: 12
										} }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
											type: "monotone",
											dataKey: "productivity",
											stroke: "oklch(0.74 0.17 52)",
											strokeWidth: 3,
											dot: { r: 4 }
										})
									]
								})
							})
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border bg-card p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-base font-bold",
							children: "Department Radar"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Productivity vs attendance"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
								width: "100%",
								height: 280,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(RadarChart, {
									data: radar,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolarGrid, { stroke: "var(--color-border)" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolarAngleAxis, {
											dataKey: "subject",
											fontSize: 11,
											stroke: "var(--color-muted-foreground)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolarRadiusAxis, {
											fontSize: 10,
											stroke: "var(--color-muted-foreground)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radar, {
											name: "Productivity",
											dataKey: "A",
											stroke: "oklch(0.74 0.17 52)",
											fill: "oklch(0.74 0.17 52)",
											fillOpacity: .4
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radar, {
											name: "Attendance",
											dataKey: "B",
											stroke: "oklch(0.45 0.13 258)",
											fill: "oklch(0.45 0.13 258)",
											fillOpacity: .3
										})
									]
								})
							})
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border bg-card p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-base font-bold",
						children: "Top Performers"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Ranked by composite score"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 grid grid-cols-1 gap-3 md:grid-cols-2",
						children: top.map((e, i) => {
							const d = departments.find((x) => x.id === e.departmentId);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 rounded-xl border bg-secondary/30 p-3 transition hover:shadow-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "grid size-9 shrink-0 place-items-center rounded-full gradient-accent font-display text-sm font-bold text-[oklch(0.16_0.04_255)]",
										children: i + 1
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Avatar, {
										className: "size-10",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarImage, { src: e.avatar }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFallback, { children: e.name[0] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "truncate text-sm font-semibold",
											children: e.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "truncate text-xs text-muted-foreground",
											children: d?.name
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-3 gap-2 text-center text-[10px] uppercase tracking-wider text-muted-foreground",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
												label: "Perf",
												value: e.performance
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
												label: "Att",
												value: e.attendance
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
												label: "Task",
												value: e.taskCompletion
											})
										]
									})
								]
							}, e.id);
						})
					})
				]
			})
		]
	});
}
function Metric({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "font-display text-sm font-bold text-foreground",
		children: value
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: label })] });
}
//#endregion
export { PerfPage as component };
