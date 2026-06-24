import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { t as Button } from "./button-CCQEfgNs.mjs";
import { n as AvatarFallback, r as AvatarImage, t as Avatar } from "./avatar-FlkOxNL0.mjs";
import { _ as Plus, c as Trash2, g as Search } from "../_libs/lucide-react.mjs";
import { n as PageHeader, t as Input } from "./portal-shell-LK33fMg2.mjs";
import { d as roles, f as shifts } from "./erp-data-0Io2E6D-.mjs";
import { n as useData } from "./data-context-BZ3c-BuD.mjs";
import { a as DialogTrigger, i as DialogTitle, n as DialogContent, r as DialogHeader, t as Dialog } from "./dialog-BdTZo8Za.mjs";
import { t as Label } from "./label-B1jF9p8Y.mjs";
import { t as Badge } from "./badge-Bt-nVIZo.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.employees-BbXVObOA.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function EmployeesPage() {
	const { employees, departments, addEmployee, removeEmployee } = useData();
	const [q, setQ] = (0, import_react.useState)("");
	const [dept, setDept] = (0, import_react.useState)("all");
	const [dialogOpen, setDialogOpen] = (0, import_react.useState)(false);
	const filtered = (0, import_react.useMemo)(() => employees.filter((e) => {
		const matchesQ = !q || e.name.toLowerCase().includes(q.toLowerCase()) || e.id.toLowerCase().includes(q.toLowerCase()) || e.email.includes(q.toLowerCase());
		const matchesD = dept === "all" || e.departmentId === dept;
		return matchesQ && matchesD;
	}), [
		q,
		dept,
		employees
	]);
	const grouped = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		(dept === "all" ? departments : departments.filter((d) => d.id === dept)).forEach((d) => {
			const emps = filtered.filter((e) => e.departmentId === d.id);
			if (emps.length) map.set(d.id, emps);
		});
		return map;
	}, [
		filtered,
		departments,
		dept
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 animate-fade-up",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Employees",
				subtitle: `${employees.length} people across ${departments.length} departments`,
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
					open: dialogOpen,
					onOpenChange: setDialogOpen,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							className: "rounded-xl gradient-accent text-[oklch(0.16_0.04_255)] font-bold shadow-luxe hover:opacity-95",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-1.5 size-4" }), " Add Employee"]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddEmployeeDialog, {
						departments,
						roles,
						shifts,
						onAdd: addEmployee,
						onClose: () => setDialogOpen(false)
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: q,
						onChange: (e) => setQ(e.target.value),
						placeholder: "Search by name, ID, email…",
						className: "h-11 rounded-xl pl-10"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					value: dept,
					onChange: (e) => setDept(e.target.value),
					className: "h-11 rounded-xl border bg-card px-3 text-sm font-medium",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "all",
						children: "All departments"
					}), departments.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: d.id,
						children: d.name
					}, d.id))]
				})]
			}),
			[...grouped.entries()].map(([deptId, emps]) => {
				const dept = departments.find((d) => d.id === deptId);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "overflow-hidden rounded-2xl border bg-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 px-5 py-4 border-b",
						style: { background: `${dept.color}10` },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "size-3 rounded-full",
								style: { background: dept.color }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-base font-bold",
								children: dept.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs text-muted-foreground",
								children: [
									"· ",
									emps.length,
									" employee",
									emps.length > 1 ? "s" : ""
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "ml-auto text-xs text-muted-foreground",
								children: ["Head: ", dept.head]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-x-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
								className: "bg-secondary/60 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-5 py-3",
										children: "Employee"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-5 py-3",
										children: "Role"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-5 py-3",
										children: "Shift"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-5 py-3",
										children: "Attendance"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-5 py-3",
										children: "Performance"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-5 py-3",
										children: "Status"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "px-5 py-3" })
								] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
								className: "divide-y",
								children: emps.map((e) => {
									const r = roles.find((x) => x.id === e.roleId);
									const s = shifts.find((x) => x.id === e.shiftId);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "transition hover:bg-secondary/40",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-5 py-3",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-3",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Avatar, {
														className: "size-9",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarImage, { src: e.avatar }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFallback, { children: e.name[0] })]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "font-semibold",
														children: e.name
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "text-xs text-muted-foreground",
														children: [
															e.id,
															" · ",
															e.email
														]
													})] })]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-5 py-3",
												children: r?.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-5 py-3 text-muted-foreground",
												children: s?.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-5 py-3",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "h-1.5 w-20 overflow-hidden rounded-full bg-secondary",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "h-full rounded-full gradient-accent",
															style: { width: `${e.attendance}%` }
														})
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-xs font-semibold",
														children: [e.attendance, "%"]
													})]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-5 py-3",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-display text-base font-bold",
													children: e.performance
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-5 py-3",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: e.status })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-5 py-3 text-right",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													variant: "ghost",
													size: "icon",
													onClick: () => {
														if (window.confirm(`Delete ${e.name} (${e.id})?`)) removeEmployee(e.id);
													},
													className: "text-muted-foreground hover:text-destructive",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
												})
											})
										]
									}, e.id);
								})
							})]
						})
					})]
				}, deptId);
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between rounded-2xl border bg-card px-5 py-3 text-xs text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"Showing ",
					filtered.length,
					" of ",
					employees.length
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						size: "sm",
						className: "rounded-lg",
						children: "Previous"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						size: "sm",
						className: "rounded-lg",
						children: "Next"
					})]
				})]
			})
		]
	});
}
function StatusBadge({ status }) {
	const m = {
		active: "bg-[oklch(0.68_0.16_152)]/15 text-[oklch(0.45_0.14_152)]",
		on_leave: "bg-[oklch(0.82_0.16_80)]/20 text-[oklch(0.45_0.14_80)]",
		inactive: "bg-secondary text-muted-foreground"
	};
	const t = status === "on_leave" ? "On leave" : status === "active" ? "Active" : "Inactive";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		variant: "outline",
		className: `border-0 ${m[status]} text-[10px] font-bold uppercase tracking-wider`,
		children: t
	});
}
function AddEmployeeDialog({ departments, roles, shifts, onAdd, onClose }) {
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [departmentId, setDepartmentId] = (0, import_react.useState)(departments[0]?.id || "");
	const [roleId, setRoleId] = (0, import_react.useState)(roles[0]?.id || "");
	const [shiftId, setShiftId] = (0, import_react.useState)(shifts[0]?.id || "");
	const handleSubmit = (e) => {
		e.preventDefault();
		if (!name.trim() || !email.trim()) return;
		onAdd({
			name: name.trim(),
			email: email.trim(),
			phone: phone.trim(),
			departmentId,
			roleId,
			shiftId
		});
		onClose();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
		className: "sm:max-w-md",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Add Employee" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: handleSubmit,
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "emp-name",
						children: "Full Name"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "emp-name",
						value: name,
						onChange: (e) => setName(e.target.value),
						placeholder: "e.g. Rahul Verma",
						required: true
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "emp-email",
						children: "Email"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "emp-email",
						type: "email",
						value: email,
						onChange: (e) => setEmail(e.target.value),
						placeholder: "e.g. rahul.verma@nexora.io",
						required: true
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "emp-phone",
						children: "Phone"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "emp-phone",
						value: phone,
						onChange: (e) => setPhone(e.target.value),
						placeholder: "e.g. +91 9876543210"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "emp-dept",
						children: "Department"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						id: "emp-dept",
						value: departmentId,
						onChange: (e) => setDepartmentId(e.target.value),
						className: "flex h-9 w-full rounded-md border border-input bg-popover px-3 py-2 text-sm text-popover-foreground shadow-sm",
						children: departments.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: d.id,
							className: "text-popover-foreground bg-popover",
							children: d.name
						}, d.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "emp-role",
						children: "Role"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						id: "emp-role",
						value: roleId,
						onChange: (e) => setRoleId(e.target.value),
						className: "flex h-9 w-full rounded-md border border-input bg-popover px-3 py-2 text-sm text-popover-foreground shadow-sm",
						children: roles.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: r.id,
							className: "text-popover-foreground bg-popover",
							children: r.name
						}, r.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "emp-shift",
						children: "Shift"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						id: "emp-shift",
						value: shiftId,
						onChange: (e) => setShiftId(e.target.value),
						className: "flex h-9 w-full rounded-md border border-input bg-popover px-3 py-2 text-sm text-popover-foreground shadow-sm",
						children: shifts.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: s.id,
							className: "text-popover-foreground bg-popover",
							children: s.name
						}, s.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex justify-end gap-3 pt-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "outline",
						onClick: onClose,
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						className: "gradient-accent text-[oklch(0.16_0.04_255)] font-bold",
						children: "Add Employee"
					})]
				})
			]
		})]
	});
}
//#endregion
export { EmployeesPage as component };
