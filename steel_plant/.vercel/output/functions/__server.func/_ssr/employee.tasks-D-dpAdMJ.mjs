import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { n as useAuth } from "./auth-aqe3FyN-.mjs";
import { r as cn, t as Button } from "./button-Bb96cEhM.mjs";
import { n as AvatarFallback, r as AvatarImage, t as Avatar } from "./avatar-Dcbxda7f.mjs";
import { $ as CircleAlert, N as Clock, Q as CircleCheck, T as ListChecks, V as Calendar, a as Upload, b as Moon, d as Sunset, h as Send, n as Users, q as ArrowRight, u as Sun, v as Play } from "../_libs/lucide-react.mjs";
import { n as PageHeader } from "./portal-shell-BKxPKSQS.mjs";
import { a as employees, l as getShift, m as tasks, s as getEmployee } from "./erp-data-0Io2E6D-.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, o as DialogTrigger, r as DialogDescription, t as Dialog } from "./dialog-rnXYoqj3.mjs";
import { t as Badge } from "./badge-DkaO4Qf4.mjs";
import { t as Progress } from "./progress-D0q-zQ4j.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/employee.tasks-D-dpAdMJ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var shiftCycle = [
	"s1",
	"s2",
	"s3"
];
function getShiftIcon(type) {
	switch (type) {
		case "morning": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "size-4" });
		case "evening": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sunset, { className: "size-4" });
		case "night": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "size-4" });
		default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-4" });
	}
}
function getShiftGradient(type) {
	switch (type) {
		case "morning": return "gradient-accent";
		case "evening": return "gradient-navy";
		case "night": return "from-indigo-900 via-purple-900 to-slate-900";
		default: return "gradient-navy";
	}
}
function getPreviousShifts(currentShiftId) {
	const idx = shiftCycle.indexOf(currentShiftId);
	const prev1 = shiftCycle[(idx + 2) % 3];
	const prev2 = shiftCycle[(idx + 1) % 3];
	return [getShift(prev1), getShift(prev2)];
}
var priorityStyle = {
	critical: "bg-destructive/15 text-destructive",
	high: "bg-[oklch(0.78_0.17_55)]/15 text-[oklch(0.55_0.17_45)]",
	medium: "bg-[oklch(0.7_0.14_220)]/15 text-[oklch(0.45_0.14_230)]",
	low: "bg-secondary text-muted-foreground"
};
function TaskDetailDialog({ task, assignee }) {
	const shift = getShift(task.shiftId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
		className: "sm:max-w-lg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: cn("rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider", priorityStyle[task.priority]),
				children: task.priority
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
				className: "text-base",
				children: task.title
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: task.description })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between rounded-xl border bg-secondary/30 p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Avatar, {
							className: "size-10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarImage, { src: assignee?.avatar }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFallback, { children: assignee?.name?.[0] ?? "?" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-sm font-semibold",
							children: assignee?.name ?? "Unassigned"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs text-muted-foreground",
							children: [
								assignee?.id ?? "—",
								" · ",
								shift?.name ?? "—",
								" shift"
							]
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[10px] font-bold text-muted-foreground",
						children: task.id
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-3 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg border p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: "Status"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 font-semibold capitalize",
								children: task.status.replace("_", " ")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg border p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: "Due"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 font-semibold",
								children: new Date(task.dueDate).toLocaleDateString(void 0, {
									month: "short",
									day: "numeric",
									year: "numeric"
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg border p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: "Est. Hours"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1 font-semibold",
								children: [task.estHours, "h"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg border p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: "Progress"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1 font-semibold",
								children: [task.progress, "%"]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-1 flex items-center justify-between text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-muted-foreground",
						children: "Progress"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-bold",
						children: [task.progress, "%"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, {
					value: task.progress,
					className: "h-2"
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "size-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: task.status === "completed" ? "This task was completed in the previous shift." : `Needs to be completed. ${task.progress}% done — ${task.estHours} hrs estimated.` })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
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
		})]
	});
}
function TaskCard({ task, assignee, compact }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: cn("cursor-pointer rounded-2xl border bg-card transition hover:shadow-luxe", compact ? "p-4" : "p-5"),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider", priorityStyle[task.priority]),
						children: task.priority
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						variant: task.status === "completed" ? "default" : task.status === "overdue" ? "destructive" : task.status === "in_progress" ? "secondary" : "outline",
						className: "text-[9px]",
						children: task.status === "completed" ? "Done" : task.status === "in_progress" ? "In Progress" : task.status === "overdue" ? "Overdue" : task.status === "under_review" ? "Review" : task.status === "reassigned" ? "Reassigned" : "Upcoming"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: cn("mt-2 font-display font-bold", compact ? "text-sm" : "text-base"),
					children: task.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: cn("mt-1 line-clamp-2 text-muted-foreground", compact ? "text-[11px]" : "text-xs"),
					children: task.description
				}),
				assignee && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2 flex items-center gap-2 text-xs text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Avatar, {
						className: "size-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarImage, { src: assignee.avatar }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFallback, {
							className: "text-[8px]",
							children: assignee.name[0]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate",
						children: assignee.name
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2 flex items-center gap-3 text-xs text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "size-3" }), new Date(task.dueDate).toLocaleDateString(void 0, {
							month: "short",
							day: "numeric"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-3" }),
							" ",
							task.estHours,
							"h"
						]
					})]
				}),
				task.status !== "completed" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted-foreground",
							children: "Progress"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-bold",
							children: [task.progress, "%"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, {
						value: task.progress,
						className: "mt-1 h-1.5"
					})]
				}),
				task.status === "completed" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2 flex items-center gap-1.5 text-xs font-bold text-green-600",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-3.5" }), " Completed"]
				}),
				task.status !== "completed" && task.status !== "overdue" && !compact && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap gap-2",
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
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TaskDetailDialog, {
		task,
		assignee
	})] });
}
function ShiftSection({ shift, tasks, employeesInShift, isCurrentShift }) {
	const completed = tasks.filter((t) => t.status === "completed");
	const pending = tasks.filter((t) => t.status !== "completed");
	const overdue = tasks.filter((t) => t.status === "overdue");
	const completionRate = tasks.length > 0 ? Math.round(completed.length / tasks.length * 100) : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border bg-card overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: cn("p-5 text-white", isCurrentShift ? "gradient-accent" : getShiftGradient(shift.type)),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid size-10 place-items-center rounded-xl bg-white/20",
							children: getShiftIcon(shift.type)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg font-bold",
							children: isCurrentShift ? "My Shift" : shift.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-white/70",
							children: [
								shift.start,
								" – ",
								shift.end,
								" · ",
								shift.type,
								" · ",
								employeesInShift.length,
								" workers"
							]
						})] })]
					}), !isCurrentShift && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hidden sm:flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-3" }), " Handover"]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 grid grid-cols-4 gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg bg-white/10 p-2 text-center backdrop-blur",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-lg font-bold",
								children: tasks.length
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[10px] text-white/60",
								children: "Total"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg bg-white/10 p-2 text-center backdrop-blur",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-lg font-bold text-green-300",
								children: completed.length
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[10px] text-white/60",
								children: "Done"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg bg-white/10 p-2 text-center backdrop-blur",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-lg font-bold text-amber-300",
								children: pending.length
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[10px] text-white/60",
								children: "Pending"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg bg-white/10 p-2 text-center backdrop-blur",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-lg font-bold text-red-300",
								children: overdue.length
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[10px] text-white/60",
								children: "Overdue"
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between text-xs text-white/70",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Shift completion" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-bold",
							children: [completionRate, "%"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, {
						value: completionRate,
						className: "mt-1 h-1.5 bg-white/20 [&>*]:bg-white"
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "p-5",
			children: tasks.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col items-center py-6 text-center text-sm text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-8 text-green-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 font-semibold",
					children: "No tasks"
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [completed.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
					className: "mb-2 flex items-center gap-1.5 text-xs font-bold text-green-600",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-3.5" }),
						" Completed (",
						completed.length,
						")"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3",
					children: completed.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TaskCard, {
						task: t,
						assignee: getEmployee(t.assigneeId),
						compact: true
					}, t.id))
				})]
			}), pending.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
				className: "mb-2 flex items-center gap-1.5 text-xs font-bold text-amber-600",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "size-3.5" }),
					" Pending — needs completion (",
					pending.length,
					")"
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3",
				children: pending.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TaskCard, {
					task: t,
					assignee: getEmployee(t.assigneeId),
					compact: true
				}, t.id))
			})] })] })
		})]
	});
}
function TasksPage() {
	const { user } = useAuth();
	const emp = getEmployee(user.id);
	const currentShift = getShift(emp.shiftId);
	const prevShifts = getPreviousShifts(emp.shiftId);
	const myTasks = tasks.filter((t) => t.assigneeId === emp.id);
	const myShiftEmployees = employees.filter((e) => e.shiftId === emp.shiftId);
	const handoverSections = prevShifts.map((shift) => {
		const shiftEmployees = employees.filter((e) => e.shiftId === shift.id);
		return {
			shift,
			employees: shiftEmployees,
			tasks: tasks.filter((t) => shiftEmployees.some((e) => e.id === t.assigneeId))
		};
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 animate-fade-up",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "My Tasks",
				subtitle: `${currentShift.name} · ${currentShift.start}–${currentShift.end}`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-3 rounded-2xl border bg-card p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-4 text-muted-foreground" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: "My shift:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold",
								children: currentShift.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs text-muted-foreground",
								children: [
									"(",
									myShiftEmployees.length,
									" workers)"
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "hidden sm:block text-muted-foreground",
						children: "|"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListChecks, { className: "size-4 text-muted-foreground" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: "My tasks:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold",
								children: myTasks.length
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs text-muted-foreground",
								children: [
									"(",
									myTasks.filter((t) => t.status === "completed").length,
									" completed)"
								]
							})
						]
					}),
					handoverSections.map(({ shift, tasks }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "hidden sm:block text-muted-foreground",
						children: "|"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-sm",
						children: [
							getShiftIcon(shift.type),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-muted-foreground",
								children: [shift.name, ":"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold",
								children: tasks.filter((t) => t.status !== "completed").length
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted-foreground",
								children: "pending"
							})
						]
					})] }, shift.id))
				]
			}),
			handoverSections.map(({ shift, employees, tasks }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShiftSection, {
				shift,
				tasks,
				employeesInShift: employees
			}, shift.id)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShiftSection, {
				shift: currentShift,
				tasks: myTasks,
				employeesInShift: myShiftEmployees,
				isCurrentShift: true
			})
		]
	});
}
//#endregion
export { TasksPage as component };
