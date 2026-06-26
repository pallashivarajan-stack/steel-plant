import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { t as Button } from "./button-Bb96cEhM.mjs";
import { n as AvatarFallback, r as AvatarImage, t as Avatar } from "./avatar-Dcbxda7f.mjs";
import { N as Clock, W as Building2, _ as Plus, c as Trash2, n as Users, s as TrendingUp } from "../_libs/lucide-react.mjs";
import { n as PageHeader, t as Input } from "./portal-shell-BKxPKSQS.mjs";
import { n as useData } from "./data-context-BZ3c-BuD.mjs";
import { t as Card } from "./card-CjUGHTvX.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, t as Dialog } from "./dialog-rnXYoqj3.mjs";
import { t as Label } from "./label-BwmA4Xr8.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.departments-DghEIxw-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function DepartmentsPage() {
	const { departments, employees, roles, shifts, addDepartment, removeDepartment, getEmployeesByDepartment, getTasksByDepartment } = useData();
	const [showNew, setShowNew] = (0, import_react.useState)(false);
	const [showDetail, setShowDetail] = (0, import_react.useState)(null);
	const [deptName, setDeptName] = (0, import_react.useState)("");
	const [deptHead, setDeptHead] = (0, import_react.useState)("");
	const handleCreate = (e) => {
		e.preventDefault();
		if (!deptName.trim() || !deptHead.trim()) return;
		addDepartment({
			name: deptName.trim(),
			head: deptHead.trim()
		});
		setDeptName("");
		setDeptHead("");
		setShowNew(false);
	};
	const detailDept = showDetail ? departments.find((d) => d.id === showDetail) : null;
	const detailEmployees = (0, import_react.useMemo)(() => showDetail ? getEmployeesByDepartment(showDetail) : [], [showDetail, employees]);
	const detailTasks = (0, import_react.useMemo)(() => showDetail ? getTasksByDepartment(showDetail) : [], [showDetail, employees]);
	const detailPresent = detailEmployees.filter((e) => e.status === "active").length;
	const detailAbsent = detailEmployees.filter((e) => e.status === "on_leave" || e.status === "inactive").length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 animate-fade-up",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Departments",
				subtitle: "Organize your workforce by function and accountability",
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					className: "rounded-xl gradient-accent text-[oklch(0.16_0.04_255)] font-bold shadow-luxe",
					onClick: () => setShowNew(true),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-1.5 size-4" }), " New Department"]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3",
				children: departments.map((d) => {
					const emps = getEmployeesByDepartment(d.id);
					const present = emps.filter((e) => e.status === "active").length;
					const absent = emps.filter((e) => e.status === "on_leave" || e.status === "inactive").length;
					const productivity = emps.length ? Math.round(emps.reduce((s, e) => s + e.performance, 0) / emps.length) : 75;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "group relative overflow-hidden rounded-2xl border bg-card p-6 transition hover:shadow-luxe cursor-pointer",
						onClick: () => setShowDetail(d.id),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute -right-12 -top-12 size-40 rounded-full opacity-20 blur-2xl transition group-hover:opacity-40",
								style: { background: d.color }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative flex items-start justify-between",
								onClick: (e) => e.stopPropagation(),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid size-12 place-items-center rounded-xl text-white shadow-md",
									style: { background: d.color },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "size-5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "ghost",
									onClick: (e) => {
										e.preventDefault();
										e.stopPropagation();
										if (window.confirm(`Delete department "${d.name}"?`)) removeDepartment(d.id);
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4 text-muted-foreground hover:text-destructive" })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "relative mt-5 font-display text-xl font-bold tracking-tight",
									children: d.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "relative text-xs text-muted-foreground",
									children: ["Led by ", d.head]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative mt-4 grid grid-cols-3 gap-3 text-center",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
											label: "Members",
											value: emps.length
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
											label: "Present",
											value: present
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
											label: "Absent",
											value: absent
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative mt-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: "Productivity"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 font-semibold text-[oklch(0.55_0.14_152)]",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "size-3" }),
												" ",
												productivity,
												"%"
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-2 h-1.5 overflow-hidden rounded-full bg-secondary",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-full rounded-full gradient-accent",
											style: { width: `${productivity}%` }
										})
									})]
								})
							] })
						]
					}, d.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: showNew,
				onOpenChange: (o) => {
					if (!o) setShowNew(false);
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "sm:max-w-md",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "New Department" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleCreate,
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Department Name" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: deptName,
									onChange: (e) => setDeptName(e.target.value),
									placeholder: "e.g. Safety & Compliance",
									required: true
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Department Head" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: deptHead,
									onChange: (e) => setDeptHead(e.target.value),
									placeholder: "e.g. Dr. Rajesh Kumar",
									required: true
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-end gap-3 pt-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									variant: "outline",
									onClick: () => setShowNew(false),
									children: "Cancel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "submit",
									className: "gradient-accent font-bold text-[oklch(0.16_0.04_255)]",
									children: "Create Department"
								})]
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: !!showDetail,
				onOpenChange: (o) => {
					if (!o) setShowDetail(null);
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					className: "sm:max-w-5xl max-h-[90vh] overflow-y-auto",
					children: detailDept && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid size-10 place-items-center rounded-lg text-white shadow-md",
								style: { background: detailDept.color },
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "size-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
								className: "text-xl",
								children: detailDept.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted-foreground",
								children: [
									"Head: ",
									detailDept.head,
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
										children: "Total Employees"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 mt-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-2xl font-bold",
											children: detailEmployees.length
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
									className: "p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs text-muted-foreground",
										children: "Present Employees"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 mt-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-4 text-green-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-2xl font-bold text-green-500",
											children: detailPresent
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
									className: "p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs text-muted-foreground",
										children: "Absent Employees"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 mt-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-4 text-red-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-2xl font-bold text-red-400",
											children: detailAbsent
										})]
									})]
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
												children: "Current Shift"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-4 py-3",
												children: "Assigned Tasks"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-4 py-3",
												children: "Task Status"
											})
										] })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
										className: "divide-y",
										children: detailEmployees.map((emp) => {
											const role = roles.find((r) => r.id === emp.roleId);
											const shift = shifts.find((s) => s.id === emp.shiftId);
											const empTasks = detailTasks.filter((t) => t.assigneeId === emp.id);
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
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: `inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${shift?.id === "s1" ? "bg-green-500/10 text-green-500" : shift?.id === "s2" ? "bg-blue-500/10 text-blue-500" : "bg-purple-500/10 text-purple-500"}`,
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-3" }), shift?.name || "—"]
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "px-4 py-3",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "flex flex-col gap-1",
															children: empTasks.length > 0 ? empTasks.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "truncate max-w-[200px] rounded-md bg-secondary/60 px-2 py-0.5 text-[11px] text-muted-foreground",
																children: t.title
															}, t.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-xs text-muted-foreground",
																children: "—"
															})
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "px-4 py-3",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "flex flex-col gap-1",
															children: empTasks.length > 0 ? empTasks.map((t) => {
																return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: `inline-block rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${{
																		upcoming: "bg-yellow-500/10 text-yellow-500",
																		in_progress: "bg-blue-500/10 text-blue-500",
																		under_review: "bg-purple-500/10 text-purple-500",
																		completed: "bg-green-500/10 text-green-500",
																		overdue: "bg-red-500/10 text-red-500",
																		reassigned: "bg-orange-500/10 text-orange-500"
																	}[t.status] || "bg-secondary text-muted-foreground"}`,
																	children: {
																		upcoming: "Pending",
																		in_progress: "In Progress",
																		under_review: "Under Review",
																		completed: "Completed",
																		overdue: "Overdue",
																		reassigned: "Reassigned"
																	}[t.status] || t.status
																}, t.id);
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-xs text-muted-foreground",
																children: "—"
															})
														})
													})
												]
											}, emp.id);
										})
									})]
								})
							})
						})
					] })
				})
			})
		]
	});
}
function Stat({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border bg-secondary/40 p-2.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "font-display text-lg font-bold",
			children: value
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-[10px] uppercase tracking-wider text-muted-foreground",
			children: label
		})]
	});
}
//#endregion
export { DepartmentsPage as component };
