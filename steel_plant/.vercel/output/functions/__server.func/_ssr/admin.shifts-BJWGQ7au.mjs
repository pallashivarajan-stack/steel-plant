import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { t as Button } from "./button-Bb96cEhM.mjs";
import { n as AvatarFallback, r as AvatarImage, t as Avatar } from "./avatar-Dcbxda7f.mjs";
import { N as Clock, W as Building2, _ as Plus, b as Moon, d as Sunset, f as Sunrise, n as Users, u as Sun } from "../_libs/lucide-react.mjs";
import { n as PageHeader, t as Input } from "./portal-shell-BKxPKSQS.mjs";
import { n as useData } from "./data-context-BZ3c-BuD.mjs";
import { t as Card } from "./card-CjUGHTvX.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, t as Dialog } from "./dialog-rnXYoqj3.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.shifts-BJWGQ7au.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ICONS = {
	s1: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sunrise, { className: "size-5" }),
	s2: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "size-5" }),
	s3: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sunset, { className: "size-5" }),
	s4: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "size-5" })
};
var ICON_COLORS = {
	s1: "bg-amber-500/15 text-amber-500",
	s2: "bg-orange-500/15 text-orange-500",
	s3: "bg-indigo-500/15 text-indigo-500",
	s4: "bg-slate-500/15 text-slate-500"
};
var PRIORITIES = [
	"low",
	"medium",
	"high",
	"critical"
];
function ShiftsPage() {
	const { shifts, employees, roles, departments, getEmployeesByShift, getTasksByEmployee, addTask } = useData();
	const [showDetail, setShowDetail] = (0, import_react.useState)(null);
	const [assigning, setAssigning] = (0, import_react.useState)(null);
	const [taskTitle, setTaskTitle] = (0, import_react.useState)("");
	const [dueDate, setDueDate] = (0, import_react.useState)("");
	const [priority, setPriority] = (0, import_react.useState)("medium");
	const detailShift = showDetail ? shifts.find((s) => s.id === showDetail) : null;
	const detailEmployees = (0, import_react.useMemo)(() => showDetail ? getEmployeesByShift(showDetail) : [], [showDetail, employees]);
	const grouped = (0, import_react.useMemo)(() => {
		if (!detailEmployees.length) return [];
		const map = /* @__PURE__ */ new Map();
		detailEmployees.forEach((emp) => {
			const deptId = emp.departmentId;
			if (!map.has(deptId)) map.set(deptId, []);
			map.get(deptId).push(emp);
		});
		return Array.from(map.entries()).sort();
	}, [detailEmployees]);
	function openAssign(empId, deptId) {
		setAssigning({
			empId,
			deptId
		});
		setTaskTitle("");
		setDueDate("");
		setPriority("medium");
	}
	function handleAssign() {
		if (!assigning || !taskTitle || !dueDate || !detailShift) return;
		addTask({
			title: taskTitle,
			description: "",
			priority,
			departmentId: assigning.deptId,
			assigneeId: assigning.empId,
			shiftId: detailShift.id,
			dueDate,
			estHours: 4,
			status: "upcoming"
		});
		setAssigning(null);
		setTaskTitle("");
		setDueDate("");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 animate-fade-up",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Shifts",
				subtitle: "24/7 coverage across four shift bands",
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					className: "rounded-xl gradient-accent text-[oklch(0.16_0.04_255)] font-bold shadow-luxe",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-1.5 size-4" }), " New Shift"]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4",
				children: shifts.map((s) => {
					const emps = employees.filter((e) => e.shiftId === s.id);
					const productivity = 78 + emps.length % 18;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "overflow-hidden rounded-2xl border bg-card transition hover:shadow-luxe",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "gradient-navy p-5 text-white cursor-pointer",
							onClick: () => setShowDetail(s.id),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid size-11 place-items-center rounded-xl bg-white/15 backdrop-blur",
										children: ICONS[s.id]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider",
										children: s.type
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-4 font-display text-lg font-bold",
									children: s.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm text-white/70",
									children: [
										s.start,
										" – ",
										s.end
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "Assigned"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-semibold",
										children: [emps.length, " people"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 flex -space-x-2",
									children: [emps.slice(0, 6).map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Avatar, {
										className: "size-7 border-2 border-card",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarImage, { src: e.avatar }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFallback, { children: e.name[0] })]
									}, e.id)), emps.length > 6 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "grid size-7 place-items-center rounded-full border-2 border-card bg-secondary text-[10px] font-bold",
										children: ["+", emps.length - 6]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 flex items-center justify-between text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "Productivity"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-display text-base font-bold",
										children: [productivity, "%"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-2 h-1.5 overflow-hidden rounded-full bg-secondary",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full rounded-full gradient-accent",
										style: { width: `${productivity}%` }
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									className: "mt-4 w-full rounded-xl",
									onClick: () => setShowDetail(s.id),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-1 size-3.5" }), " Assign Tasks"]
								})
							]
						})]
					}, s.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: !!showDetail,
				onOpenChange: (o) => {
					if (!o) {
						setShowDetail(null);
						setAssigning(null);
					}
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					className: "sm:max-w-5xl max-h-[90vh] overflow-y-auto",
					children: detailShift && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `grid size-11 place-items-center rounded-xl ${ICON_COLORS[showDetail] || "bg-primary/10 text-primary"}`,
								children: ICONS[showDetail] || /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
								className: "text-xl",
								children: detailShift.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted-foreground",
								children: [
									detailShift.start,
									" – ",
									detailShift.end,
									" · ",
									detailShift.type,
									" · ",
									detailEmployees.length,
									" employees"
								]
							})] })]
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-3 gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
									className: "p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs text-muted-foreground",
										children: "Start / End"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 mt-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xl font-bold",
											children: [
												detailShift.start,
												" – ",
												detailShift.end
											]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
									className: "p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs text-muted-foreground",
										children: "Employees"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 mt-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-4 text-blue-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xl font-bold text-blue-500",
											children: detailEmployees.length
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
									className: "p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs text-muted-foreground",
										children: "Departments"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 mt-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "size-4 text-purple-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xl font-bold text-purple-500",
											children: grouped.length
										})]
									})]
								})
							]
						}),
						grouped.map(([deptId, emps]) => {
							const dept = departments.find((d) => d.id === deptId);
							const showEmps = emps.slice(0, 4);
							const extra = emps.length - 4;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 mb-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "size-2.5 rounded-full",
											style: { background: dept?.color || "oklch(0.5 0 0)" }
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "font-display text-base font-bold",
											children: dept?.name || deptId
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs text-muted-foreground",
											children: [
												"· ",
												emps.length,
												" employees"
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "overflow-hidden rounded-2xl border bg-card",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "overflow-x-auto",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
											className: "w-full text-sm",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
												className: "bg-secondary/60 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "px-4 py-3",
														children: "Employee Name"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "px-4 py-3",
														children: "Employee ID"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "px-4 py-3",
														children: "Designation"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "px-4 py-3",
														children: "Assigned Tasks"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "px-4 py-3 w-24",
														children: "Action"
													})
												] })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
												className: "divide-y",
												children: showEmps.map((emp) => {
													const role = roles.find((r) => r.id === emp.roleId);
													const empTasks = getTasksByEmployee(emp.id);
													const isAssigning = assigning?.empId === emp.id;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
														className: "transition hover:bg-secondary/40",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																className: "px-4 py-3",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "flex items-center gap-3",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Avatar, {
																		className: "size-8",
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarImage, { src: emp.avatar }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFallback, { children: emp.name[0] })]
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "font-semibold",
																		children: emp.name
																	})]
																})
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																className: "px-4 py-3 text-xs font-mono text-muted-foreground",
																children: emp.id
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																className: "px-4 py-3 text-sm",
																children: role?.name || "—"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																className: "px-4 py-3",
																children: empTasks.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "flex flex-wrap gap-1",
																	children: [empTasks.slice(0, 3).map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "truncate max-w-[160px] rounded-md bg-secondary/60 px-2 py-0.5 text-[11px] text-muted-foreground",
																		children: t.title
																	}, t.id)), empTasks.length > 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																		className: "text-[10px] text-muted-foreground",
																		children: [
																			"+",
																			empTasks.length - 3,
																			" more"
																		]
																	})]
																}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-xs text-muted-foreground",
																	children: "—"
																})
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																className: "px-4 py-3",
																children: isAssigning ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "flex flex-col gap-1.5 min-w-[220px]",
																	children: [
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
																			placeholder: "Task title",
																			value: taskTitle,
																			onChange: (e) => setTaskTitle(e.target.value),
																			className: "h-7 text-xs"
																		}),
																		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																			className: "flex gap-1",
																			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
																				type: "date",
																				value: dueDate,
																				onChange: (e) => setDueDate(e.target.value),
																				className: "h-7 text-xs flex-1"
																			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
																				value: priority,
																				onChange: (e) => setPriority(e.target.value),
																				className: "h-7 rounded-md border bg-transparent text-xs px-1",
																				children: PRIORITIES.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
																					value: p,
																					children: p[0].toUpperCase() + p.slice(1)
																				}, p))
																			})]
																		}),
																		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																			className: "flex gap-1",
																			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																				size: "sm",
																				className: "h-6 text-[10px] flex-1 rounded-md",
																				disabled: !taskTitle || !dueDate,
																				onClick: handleAssign,
																				children: "Assign"
																			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																				size: "sm",
																				variant: "ghost",
																				className: "h-6 text-[10px] rounded-md",
																				onClick: () => setAssigning(null),
																				children: "x"
																			})]
																		})
																	]
																}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
																	size: "sm",
																	variant: "outline",
																	className: "h-7 text-[10px] rounded-lg",
																	onClick: () => openAssign(emp.id, deptId),
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-0.5 size-3" }), " Add Task"]
																})
															})
														]
													}, emp.id);
												})
											})]
										})
									})
								}),
								extra > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-2 text-center text-xs text-muted-foreground",
									children: [
										"+ ",
										extra,
										" more employee",
										extra > 1 ? "s" : "",
										" in this department"
									]
								})
							] }, deptId);
						})
					] })
				})
			})
		]
	});
}
//#endregion
export { ShiftsPage as component };
