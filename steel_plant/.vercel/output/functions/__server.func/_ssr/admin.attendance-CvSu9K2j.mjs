import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { n as AvatarFallback, r as AvatarImage, t as Avatar } from "./avatar-FlkOxNL0.mjs";
import { V as CalendarDays, b as Moon, d as Sunset, f as Sunrise, i as UserCheck, r as UserX, u as Sun, y as PlaneTakeoff } from "../_libs/lucide-react.mjs";
import { n as PageHeader } from "./portal-shell-LK33fMg2.mjs";
import { a as employees, f as shifts, n as attendanceForEmployee } from "./erp-data-0Io2E6D-.mjs";
import { n as useData } from "./data-context-BZ3c-BuD.mjs";
import { t as StatCard } from "./stat-card-BxhzUvlv.mjs";
import { t as Calendar$1 } from "./calendar-ua8Goefe.mjs";
import { t as Card } from "./card-Bav9nr75.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.attendance-CvSu9K2j.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SHIFT_ICONS = {
	s1: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sunrise, { className: "size-4" }),
	s2: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "size-4" }),
	s3: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sunset, { className: "size-4" }),
	s4: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "size-4" })
};
var SHIFT_COLORS = {
	s1: "text-amber-500",
	s2: "text-orange-500",
	s3: "text-indigo-500"
};
function AttendancePage() {
	const { departments } = useData();
	const [selected, setSelected] = (0, import_react.useState)(/* @__PURE__ */ new Date());
	const [view, setView] = (0, import_react.useState)("month");
	const dateStr = selected.toISOString().slice(0, 10);
	const dayAttendance = (0, import_react.useMemo)(() => {
		return employees.map((e) => {
			let status = attendanceForEmployee(e.id).find((r) => r.date === dateStr)?.status || "absent";
			if (e.status === "on_leave" && status === "present") status = "leave";
			return {
				e,
				status
			};
		});
	}, [dateStr]);
	const present = dayAttendance.filter((d) => d.status === "present").length;
	const absent = dayAttendance.filter((d) => d.status === "absent").length;
	const leave = dayAttendance.filter((d) => d.status === "leave").length;
	const holiday = dayAttendance.filter((d) => d.status === "holiday").length;
	const coverage = employees.length - holiday > 0 ? Math.round(present / (employees.length - holiday) * 100) : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 animate-fade-up",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Attendance",
			subtitle: "Weekly & monthly · date-wise reports"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-1 gap-6 lg:grid-cols-[340px_1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 mb-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "size-4 text-muted-foreground" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-semibold",
								children: "Select Date"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "ml-auto flex rounded-lg border text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: `px-2.5 py-1 rounded-l-lg transition ${view === "month" ? "bg-primary text-primary-foreground" : ""}`,
									onClick: () => setView("month"),
									children: "Month"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: `px-2.5 py-1 rounded-r-lg transition ${view === "week" ? "bg-primary text-primary-foreground" : ""}`,
									onClick: () => setView("week"),
									children: "Week"
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar$1, {
						mode: "single",
						selected,
						onSelect: (d) => d && setSelected(d),
						numberOfMonths: view === "month" ? 1 : 1,
						fixedWeeks: view === "week",
						className: "mx-auto"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex items-center justify-between rounded-xl bg-secondary/40 px-3 py-2 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted-foreground",
							children: selected.toLocaleDateString(void 0, { weekday: "long" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold",
							children: selected.toLocaleDateString(void 0, {
								month: "short",
								day: "numeric",
								year: "numeric"
							})
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-3 sm:grid-cols-4",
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
							label: "On Leave",
							value: leave,
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlaneTakeoff, { className: "size-5" }),
							accent: "violet",
							trend: "flat"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Coverage",
							value: `${coverage}%`,
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "size-5" }),
							accent: "navy"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border bg-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "border-b px-5 py-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "font-display text-base font-bold",
							children: ["Roll Call — ", selected.toLocaleDateString(void 0, {
								weekday: "long",
								month: "long",
								day: "numeric"
							})]
						})
					}), [
						"present",
						"absent",
						"leave"
					].map((status) => {
						const items = dayAttendance.filter((d) => d.status === status);
						if (!items.length) return null;
						const grouped = /* @__PURE__ */ new Map();
						items.forEach(({ e }) => {
							const key = departments.find((d) => d.id === e.departmentId)?.name || "Unknown";
							if (!grouped.has(key)) grouped.set(key, []);
							grouped.get(key).push(items.find((d) => d.e.id === e.id));
						});
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-b last:border-b-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 px-5 pt-4 pb-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `size-2 rounded-full ${status === "present" ? "bg-[oklch(0.55_0.14_152)]" : status === "absent" ? "bg-destructive" : "bg-[oklch(0.82_0.16_80)]"}` }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-bold uppercase tracking-wider text-muted-foreground",
										children: status
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs text-muted-foreground",
										children: ["· ", items.length]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-1 px-5 pb-4",
								children: [...grouped.entries()].map(([deptName, deptItems]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2 rounded-lg bg-secondary/30 px-3 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] font-semibold text-muted-foreground min-w-[140px]",
										children: deptName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap gap-1.5",
										children: [deptItems.slice(0, 6).map(({ e }) => {
											const s = shifts.find((sh) => sh.id === e.shiftId);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 rounded-md bg-card px-2 py-1 text-xs",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Avatar, {
														className: "size-5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarImage, { src: e.avatar }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFallback, {
															className: "text-[8px]",
															children: e.name[0]
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-medium",
														children: e.name
													}),
													s && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: SHIFT_COLORS[s.id] || "text-muted-foreground",
														children: SHIFT_ICONS[s.id]
													})
												]
											}, e.id);
										}), deptItems.length > 6 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[10px] text-muted-foreground self-center",
											children: ["+", deptItems.length - 6]
										})]
									})]
								}, deptName))
							})]
						}, status);
					})]
				})]
			})]
		})]
	});
}
//#endregion
export { AttendancePage as component };
