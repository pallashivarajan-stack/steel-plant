import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { t as Button } from "./button-Bb96cEhM.mjs";
import { n as AvatarFallback, r as AvatarImage, t as Avatar } from "./avatar-Dcbxda7f.mjs";
import { M as Download, N as Clock, W as Building2, b as Moon, d as Sunset, et as ChartColumn, f as Sunrise, i as UserCheck, k as FileText, n as Users, r as UserX, s as TrendingUp, u as Sun, y as PlaneTakeoff } from "../_libs/lucide-react.mjs";
import { n as PageHeader } from "./portal-shell-BKxPKSQS.mjs";
import { a as employees, f as shifts, n as attendanceForEmployee } from "./erp-data-0Io2E6D-.mjs";
import { n as useData } from "./data-context-BZ3c-BuD.mjs";
import { t as Calendar$1 } from "./calendar-WZVXAgp8.mjs";
import { t as Card } from "./card-CjUGHTvX.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, t as Dialog } from "./dialog-rnXYoqj3.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.reports-CTX5wrSK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SHIFT_ICONS = {
	s1: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sunrise, { className: "size-3.5" }),
	s2: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "size-3.5" }),
	s3: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sunset, { className: "size-3.5" }),
	s4: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "size-3.5" })
};
var SHIFT_COLORS = {
	s1: "text-amber-500",
	s2: "text-orange-500",
	s3: "text-indigo-500"
};
var reports = [
	{
		id: "master",
		title: "Employee Master Report",
		desc: "Complete roster with roles, shifts and tenure.",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-5" })
	},
	{
		id: "attendance",
		title: "Attendance Report",
		desc: "Daily, weekly and monthly attendance breakdown.",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-5" })
	},
	{
		id: "performance",
		title: "Performance Report",
		desc: "Composite scores, rankings, growth deltas.",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "size-5" })
	},
	{
		id: "shift",
		title: "Shift Coverage Report",
		desc: "Shift-wise headcount, productivity, gaps.",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "size-5" })
	},
	{
		id: "dept-perf",
		title: "Department Performance",
		desc: "Department KPIs and comparisons.",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "size-5" })
	},
	{
		id: "productivity",
		title: "Productivity Trends",
		desc: "Quarterly productivity over the year.",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "size-5" })
	}
];
function ReportsPage() {
	const [activeReport, setActiveReport] = (0, import_react.useState)(null);
	(0, import_react.useRef)(null);
	function downloadPDF() {
		window.print();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 animate-fade-up",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Reports & Analytics",
				subtitle: "Generate enterprise-grade exports in seconds"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3",
				children: reports.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "group cursor-pointer rounded-2xl border bg-card p-6 transition hover:shadow-luxe",
					onClick: () => setActiveReport(r.id),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid size-12 place-items-center rounded-xl gradient-navy text-white",
								children: r.icon
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4 text-muted-foreground transition group-hover:text-accent" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-4 font-display text-base font-bold",
							children: r.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: r.desc
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								size: "sm",
								className: "flex-1 rounded-lg",
								onClick: (e) => {
									e.stopPropagation();
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "mr-1 size-3.5" }), " Excel"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								size: "sm",
								className: "flex-1 rounded-lg",
								onClick: (e) => {
									e.stopPropagation();
									setActiveReport(r.id);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "mr-1 size-3.5" }), " PDF"]
							})]
						})
					]
				}, r.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "hidden print:block",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrintView, { reportId: activeReport || "" })
			}),
			activeReport === "master" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MasterReportDialog, {
				open: !!activeReport,
				onClose: () => setActiveReport(null),
				onDownload: downloadPDF
			}),
			activeReport === "attendance" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AttendanceReportDialog, {
				open: !!activeReport,
				onClose: () => setActiveReport(null),
				onDownload: downloadPDF
			}),
			activeReport === "performance" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PerformanceReportDialog, {
				open: !!activeReport,
				onClose: () => setActiveReport(null),
				onDownload: downloadPDF
			}),
			activeReport === "shift" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShiftReportDialog, {
				open: !!activeReport,
				onClose: () => setActiveReport(null),
				onDownload: downloadPDF
			}),
			activeReport === "dept-perf" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeptPerfReportDialog, {
				open: !!activeReport,
				onClose: () => setActiveReport(null),
				onDownload: downloadPDF
			}),
			activeReport === "productivity" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductivityReportDialog, {
				open: !!activeReport,
				onClose: () => setActiveReport(null),
				onDownload: downloadPDF
			})
		]
	});
}
function PrintView({ reportId }) {
	const { employees, departments, roles, tasks } = useData();
	if (!reportId) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "p-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "text-2xl font-bold mb-2",
				children: ["nexora — ", reports.find((r) => r.id === reportId)?.title]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted-foreground mb-6",
				children: ["Generated ", (/* @__PURE__ */ new Date()).toLocaleDateString()]
			}),
			reportId === "master" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full text-sm border-collapse",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-b",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "text-left py-2",
							children: "Name"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "text-left py-2",
							children: "ID"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "text-left py-2",
							children: "Dept"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "text-left py-2",
							children: "Role"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "text-left py-2",
							children: "Shift"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "text-left py-2",
							children: "Status"
						})
					]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: employees.map((e) => {
					const d = departments.find((x) => x.id === e.departmentId);
					const r = roles.find((x) => x.id === e.roleId);
					const s = shifts.find((x) => x.id === e.shiftId);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-1.5",
								children: e.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-1.5",
								children: e.id
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-1.5",
								children: d?.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-1.5",
								children: r?.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-1.5",
								children: s?.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-1.5",
								children: e.status
							})
						]
					}, e.id);
				}) })]
			}),
			reportId === "attendance" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full text-sm border-collapse",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-b",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "text-left py-2",
							children: "Employee"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "text-left py-2",
							children: "ID"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "text-left py-2",
							children: "Dept"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "text-left py-2",
							children: "Shift"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "text-left py-2",
							children: "Status"
						})
					]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: employees.map((e) => {
					const d = departments.find((x) => x.id === e.departmentId);
					const status = attendanceForEmployee(e.id).find((r) => r.date === (/* @__PURE__ */ new Date()).toISOString().slice(0, 10))?.status || "absent";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-1.5",
								children: e.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-1.5",
								children: e.id
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-1.5",
								children: d?.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-1.5",
								children: shifts.find((s) => s.id === e.shiftId)?.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-1.5",
								children: status
							})
						]
					}, e.id);
				}) })]
			}),
			reportId === "shift" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full text-sm border-collapse",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-b",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "text-left py-2",
							children: "Shift"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "text-left py-2",
							children: "Time"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "text-left py-2",
							children: "Employees"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "text-left py-2",
							children: "Productivity"
						})
					]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: shifts.map((s) => {
					const emps = employees.filter((e) => e.shiftId === s.id);
					const prod = 78 + emps.length % 18;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-1.5",
								children: s.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								className: "py-1.5",
								children: [
									s.start,
									"–",
									s.end
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-1.5",
								children: emps.length
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								className: "py-1.5",
								children: [prod, "%"]
							})
						]
					}, s.id);
				}) })]
			})
		]
	});
}
function ReportHeader({ title, onClose, onDownload }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
		className: "flex-row items-center justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
			className: "text-xl",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex gap-2",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				size: "sm",
				variant: "outline",
				className: "rounded-lg",
				onClick: onDownload,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "mr-1 size-3.5" }), " PDF"]
			})
		})]
	});
}
function MasterReportDialog({ open, onClose, onDownload }) {
	const { employees, departments, roles } = useData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: (o) => {
			if (!o) onClose();
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "sm:max-w-5xl max-h-[90vh] overflow-y-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportHeader, {
				title: "Employee Master Report",
				onClose,
				onDownload
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-4",
				children: departments.map((d) => {
					const emps = employees.filter((e) => e.departmentId === d.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 mb-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "size-2.5 rounded-full",
								style: { background: d.color }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-sm font-bold",
								children: d.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs text-muted-foreground",
								children: ["· ", emps.length]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-hidden rounded-xl border",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
								className: "bg-secondary/60 text-left text-[11px] font-semibold uppercase text-muted-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-2",
										children: "Name"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-2",
										children: "ID"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-2",
										children: "Role"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-2",
										children: "Email"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-2",
										children: "Status"
									})
								] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
								className: "divide-y",
								children: emps.map((e) => {
									const r = roles.find((x) => x.id === e.roleId);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-4 py-2 font-medium",
												children: e.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-4 py-2 text-muted-foreground",
												children: e.id
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-4 py-2",
												children: r?.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-4 py-2 text-muted-foreground",
												children: e.email
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-4 py-2",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `rounded-full px-2 py-0.5 text-[10px] font-bold ${e.status === "active" ? "bg-green-500/15 text-green-600" : e.status === "on_leave" ? "bg-yellow-500/15 text-yellow-600" : "bg-secondary text-muted-foreground"}`,
													children: e.status
												})
											})
										]
									}, e.id);
								})
							})]
						})
					})] }, d.id);
				})
			})]
		})
	});
}
function AttendanceReportDialog({ open, onClose, onDownload }) {
	const { departments } = useData();
	const [selected, setSelected] = (0, import_react.useState)(/* @__PURE__ */ new Date());
	const dateStr = selected.toISOString().slice(0, 10);
	const data = (0, import_react.useMemo)(() => {
		return employees.map((e) => {
			let status = attendanceForEmployee(e.id).find((r) => r.date === dateStr)?.status || "absent";
			if (e.status === "on_leave" && status === "present") status = "leave";
			return {
				e,
				status
			};
		});
	}, [dateStr]);
	const present = data.filter((d) => d.status === "present").length;
	const absent = data.filter((d) => d.status === "absent").length;
	const leave = data.filter((d) => d.status === "leave").length;
	const holiday = data.filter((d) => d.status === "holiday").length;
	const coverage = employees.length - holiday > 0 ? Math.round(present / (employees.length - holiday) * 100) : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: (o) => {
			if (!o) onClose();
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "sm:max-w-5xl max-h-[90vh] overflow-y-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportHeader, {
				title: "Attendance Report",
				onClose,
				onDownload
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 gap-4 lg:grid-cols-[280px_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar$1, {
					mode: "single",
					selected,
					onSelect: (d) => d && setSelected(d),
					className: "mx-auto"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-center text-xs text-muted-foreground",
					children: selected.toLocaleDateString(void 0, {
						weekday: "long",
						month: "short",
						day: "numeric",
						year: "numeric"
					})
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-4 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-muted-foreground",
									children: "Present"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1 mt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "size-4 text-green-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xl font-bold text-green-500",
										children: present
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-muted-foreground",
									children: "Absent"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1 mt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserX, { className: "size-4 text-red-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xl font-bold text-red-500",
										children: absent
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-muted-foreground",
									children: "On Leave"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1 mt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlaneTakeoff, { className: "size-4 text-yellow-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xl font-bold text-yellow-500",
										children: leave
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-muted-foreground",
									children: "Coverage"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xl font-bold",
									children: [coverage, "%"]
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-hidden rounded-xl border",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
								className: "bg-secondary/60 text-left text-[11px] font-semibold uppercase text-muted-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-2",
										children: "Employee"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-2",
										children: "Dept"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-2",
										children: "Shift"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-2",
										children: "Status"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-2",
										children: "Check-In"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-2",
										children: "Check-Out"
									})
								] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
								className: "divide-y",
								children: data.map(({ e, status }) => {
									const d = departments.find((x) => x.id === e.departmentId);
									const s = shifts.find((x) => x.id === e.shiftId);
									const record = attendanceForEmployee(e.id).find((r) => r.date === dateStr);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: `text-xs transition hover:bg-secondary/40 ${status === "absent" ? "bg-red-500/5" : status === "leave" ? "bg-yellow-500/5" : ""}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-4 py-2",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Avatar, {
														className: "size-7",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarImage, { src: e.avatar }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFallback, { children: e.name[0] })]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-medium",
														children: e.name
													})]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-4 py-2 text-muted-foreground",
												children: d?.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-4 py-2",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: SHIFT_COLORS[s?.id || ""] || "",
													children: [
														SHIFT_ICONS[s?.id || ""],
														" ",
														s?.name
													]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-4 py-2",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `rounded-full px-2 py-0.5 text-[10px] font-bold ${status === "present" ? "bg-green-500/15 text-green-600" : status === "leave" ? "bg-yellow-500/15 text-yellow-600" : status === "absent" ? "bg-red-500/15 text-red-600" : "bg-secondary text-muted-foreground"}`,
													children: status
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-4 py-2 font-mono",
												children: record?.checkIn || "—"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-4 py-2 font-mono",
												children: record?.checkOut || "—"
											})
										]
									}, e.id);
								})
							})]
						})
					})]
				})]
			})]
		})
	});
}
function PerformanceReportDialog({ open, onClose, onDownload }) {
	const { employees, departments, roles } = useData();
	const sorted = [...employees].sort((a, b) => b.performance - a.performance);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: (o) => {
			if (!o) onClose();
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "sm:max-w-4xl max-h-[90vh] overflow-y-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportHeader, {
				title: "Performance Report",
				onClose,
				onDownload
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-hidden rounded-xl border",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "bg-secondary/60 text-left text-[11px] font-semibold uppercase text-muted-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-2",
								children: "#"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-2",
								children: "Employee"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-2",
								children: "Dept"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-2",
								children: "Role"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-2",
								children: "Score"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-2",
								children: "Attendance"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-2",
								children: "Tasks"
							})
						] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
						className: "divide-y",
						children: sorted.map((e, i) => {
							const d = departments.find((x) => x.id === e.departmentId);
							const r = roles.find((x) => x.id === e.roleId);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-2 font-bold",
										children: i + 1
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Avatar, {
												className: "size-7",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarImage, { src: e.avatar }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFallback, { children: e.name[0] })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium",
												children: e.name
											})]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-2 text-muted-foreground",
										children: d?.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-2",
										children: r?.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold",
											children: e.performance
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "px-4 py-2",
										children: [e.attendance, "%"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "px-4 py-2",
										children: [e.taskCompletion, "%"]
									})
								]
							}, e.id);
						})
					})]
				})
			})]
		})
	});
}
function ShiftReportDialog({ open, onClose, onDownload }) {
	const { employees, departments } = useData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: (o) => {
			if (!o) onClose();
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "sm:max-w-4xl max-h-[90vh] overflow-y-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportHeader, {
				title: "Shift Coverage Report",
				onClose,
				onDownload
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-4",
				children: shifts.map((s) => {
					const emps = employees.filter((e) => e.shiftId === s.id);
					const prod = 78 + emps.length % 18;
					const grouped = /* @__PURE__ */ new Map();
					emps.forEach((e) => {
						if (!grouped.has(e.departmentId)) grouped.set(e.departmentId, []);
						grouped.get(e.departmentId).push(e);
					});
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "overflow-hidden rounded-xl border",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "gradient-navy px-4 py-3 text-white",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "font-display font-bold",
								children: [
									s.name,
									" (",
									s.start,
									" – ",
									s.end,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-white/70",
								children: [
									emps.length,
									" employees · ",
									prod,
									"% productivity"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
								className: "bg-secondary/60 text-left text-[11px] font-semibold uppercase text-muted-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-2",
										children: "Department"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-2",
										children: "Headcount"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-2",
										children: "Employees"
									})
								] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
								className: "divide-y",
								children: [...grouped.entries()].map(([deptId, deptEmps]) => {
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-4 py-2 font-medium",
												children: departments.find((x) => x.id === deptId)?.name || deptId
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-4 py-2",
												children: deptEmps.length
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-4 py-2",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "flex flex-wrap gap-1",
													children: deptEmps.slice(0, 8).map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "rounded-md bg-secondary/60 px-2 py-0.5",
														children: e.name
													}, e.id))
												})
											})
										]
									}, deptId);
								})
							})]
						})]
					}, s.id);
				})
			})]
		})
	});
}
function DeptPerfReportDialog({ open, onClose, onDownload }) {
	const { employees, departments } = useData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: (o) => {
			if (!o) onClose();
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "sm:max-w-4xl max-h-[90vh] overflow-y-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportHeader, {
				title: "Department Performance",
				onClose,
				onDownload
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-hidden rounded-xl border",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "bg-secondary/60 text-left text-[11px] font-semibold uppercase text-muted-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-2",
								children: "Department"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-2",
								children: "Head"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-2",
								children: "Headcount"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-2",
								children: "Avg Attendance"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-2",
								children: "Avg Performance"
							})
						] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
						className: "divide-y",
						children: departments.map((d) => {
							const emps = employees.filter((e) => e.departmentId === d.id);
							const avgAtt = emps.length ? Math.round(emps.reduce((a, e) => a + e.attendance, 0) / emps.length) : 0;
							const avgPerf = emps.length ? Math.round(emps.reduce((a, e) => a + e.performance, 0) / emps.length) : 0;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "size-2.5 rounded-full",
												style: { background: d.color }
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium",
												children: d.name
											})]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-2",
										children: d.head
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-2",
										children: emps.length
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "px-4 py-2",
										children: [avgAtt, "%"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-2 font-bold",
										children: avgPerf
									})
								]
							}, d.id);
						})
					})]
				})
			})]
		})
	});
}
function ProductivityReportDialog({ open, onClose, onDownload }) {
	const { monthlyTrend } = useData();
	const data = monthlyTrend || [
		{
			m: "Jan",
			productivity: 72,
			attendance: 88
		},
		{
			m: "Feb",
			productivity: 75,
			attendance: 86
		},
		{
			m: "Mar",
			productivity: 78,
			attendance: 89
		},
		{
			m: "Apr",
			productivity: 81,
			attendance: 91
		},
		{
			m: "May",
			productivity: 79,
			attendance: 90
		},
		{
			m: "Jun",
			productivity: 84,
			attendance: 92
		},
		{
			m: "Jul",
			productivity: 86,
			attendance: 93
		},
		{
			m: "Aug",
			productivity: 88,
			attendance: 94
		},
		{
			m: "Sep",
			productivity: 87,
			attendance: 92
		},
		{
			m: "Oct",
			productivity: 91,
			attendance: 95
		},
		{
			m: "Nov",
			productivity: 93,
			attendance: 96
		},
		{
			m: "Dec",
			productivity: 95,
			attendance: 97
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: (o) => {
			if (!o) onClose();
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "sm:max-w-4xl max-h-[90vh] overflow-y-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportHeader, {
				title: "Productivity Trends",
				onClose,
				onDownload
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-hidden rounded-xl border",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "bg-secondary/60 text-left text-[11px] font-semibold uppercase text-muted-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-2",
								children: "Month"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-2",
								children: "Productivity"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-2",
								children: "Attendance"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-2",
								children: "Change"
							})
						] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
						className: "divide-y",
						children: data.map((d, i) => {
							const prev = i > 0 ? data[i - 1].productivity : d.productivity;
							const change = d.productivity - prev;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-2 font-medium",
										children: d.m
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "h-1.5 w-24 overflow-hidden rounded-full bg-secondary",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "h-full rounded-full gradient-accent",
													style: { width: `${d.productivity}%` }
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [d.productivity, "%"] })]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "px-4 py-2",
										children: [d.attendance, "%"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: `font-bold ${change >= 0 ? "text-green-600" : "text-red-600"}`,
											children: [
												change >= 0 ? "+" : "",
												change,
												"%"
											]
										})
									})
								]
							}, d.m);
						})
					})]
				})
			})]
		})
	});
}
//#endregion
export { ReportsPage as component };
