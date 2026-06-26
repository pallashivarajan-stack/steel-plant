import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { n as useAuth } from "./auth-aqe3FyN-.mjs";
import { r as cn } from "./button-Bb96cEhM.mjs";
import { n as AvatarFallback, r as AvatarImage, t as Avatar } from "./avatar-Dcbxda7f.mjs";
import { N as Clock, Q as CircleCheck, V as Calendar, W as Building2, b as Moon, d as Sunset, n as Users, u as Sun, w as ListTodo } from "../_libs/lucide-react.mjs";
import { n as PageHeader } from "./portal-shell-BKxPKSQS.mjs";
import { a as employees, c as getRole, l as getShift, m as tasks, o as getDepartment, s as getEmployee } from "./erp-data-0Io2E6D-.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, o as DialogTrigger, r as DialogDescription, t as Dialog } from "./dialog-rnXYoqj3.mjs";
import { t as Badge } from "./badge-DkaO4Qf4.mjs";
import { t as Progress } from "./progress-D0q-zQ4j.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/employee.department-DjVr-ph4.js
var import_jsx_runtime = require_jsx_runtime();
function getShiftIcon(type) {
	switch (type) {
		case "morning": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "size-4" });
		case "evening": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sunset, { className: "size-4" });
		case "night": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "size-4" });
		default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-4" });
	}
}
function MemberDetailDialog({ member, tasks }) {
	const role = getRole(member.roleId);
	const shift = getShift(member.shiftId);
	const inProgress = tasks.filter((t) => t.status === "in_progress" || t.status === "under_review");
	const completed = tasks.filter((t) => t.status === "completed");
	const overdue = tasks.filter((t) => t.status === "overdue");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
		className: "sm:max-w-xl",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Avatar, {
				className: "size-14",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarImage, { src: member.avatar }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFallback, {
					className: "text-lg",
					children: member.name[0]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: member.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: [
				member.id,
				" · ",
				role?.name ?? "—",
				" · ",
				shift?.name ?? "—"
			] })] })]
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-3 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg border p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: "Shift"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1 flex items-center gap-1.5 font-semibold",
								children: [
									shift ? getShiftIcon(shift.type) : null,
									shift?.name ?? "—",
									" (",
									shift?.start ?? "",
									"–",
									shift?.end ?? "",
									")"
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg border p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: "Department"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 font-semibold",
								children: getDepartment(member.departmentId)?.name ?? "—"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg border p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: "Performance"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1 font-semibold",
								children: [member.performance, "%"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg border p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: "Attendance"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1 font-semibold",
								children: [member.attendance, "%"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg border p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: "Task Completion"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1 font-semibold",
								children: [member.taskCompletion, "%"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg border p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: "Status"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								variant: member.status === "active" ? "default" : member.status === "on_leave" ? "secondary" : "destructive",
								className: "mt-1",
								children: member.status.replace("_", " ")
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-3 gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col items-center rounded-xl bg-green-50 p-3 text-center dark:bg-green-950/20",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-5 text-green-600" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 text-lg font-bold text-green-600",
									children: completed.length
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-muted-foreground",
									children: "Completed"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col items-center rounded-xl bg-amber-50 p-3 text-center dark:bg-amber-950/20",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-5 text-amber-600" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 text-lg font-bold text-amber-600",
									children: inProgress.length
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-muted-foreground",
									children: "In Progress"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col items-center rounded-xl bg-red-50 p-3 text-center dark:bg-red-950/20",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListTodo, { className: "size-5 text-red-600" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 text-lg font-bold text-red-600",
									children: overdue.length
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-muted-foreground",
									children: "Overdue"
								})
							]
						})
					]
				}),
				tasks.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
					className: "mb-2 text-sm font-bold",
					children: [
						"All Tasks (",
						tasks.length,
						")"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "max-h-52 space-y-2 overflow-y-auto",
					children: tasks.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between rounded-lg border p-2.5 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "truncate font-semibold",
								children: t.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-0.5 flex items-center gap-2 text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.status.replace("_", " ") }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "size-3" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: new Date(t.dueDate).toLocaleDateString(void 0, {
										month: "short",
										day: "numeric"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [t.progress, "%"] })
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-1.5 w-16 overflow-hidden rounded-full bg-secondary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: cn("h-full rounded-full", t.status === "completed" ? "bg-green-500" : t.status === "overdue" ? "bg-red-500" : "bg-amber-500"),
									style: { width: `${t.progress}%` }
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								variant: t.priority === "high" || t.priority === "critical" ? "destructive" : "secondary",
								className: "text-[9px]",
								children: t.priority
							})]
						})]
					}, t.id))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between rounded-lg border bg-secondary/30 p-3 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted-foreground",
							children: "Total"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-bold",
							children: tasks.length
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted-foreground",
							children: "Done"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-bold text-green-600",
							children: completed.length
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted-foreground",
							children: "Rate"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-bold",
							children: [tasks.length > 0 ? Math.round(completed.length / tasks.length * 100) : 0, "%"]
						})
					]
				})
			]
		})]
	});
}
function ShiftGroupCard({ shift, members, totalTasks, completedTasks, pendingTasks }) {
	const rate = totalTasks > 0 ? Math.round(completedTasks / totalTasks * 100) : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "rounded-2xl border bg-card overflow-hidden",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: cn("p-4 text-white", shift.type === "morning" ? "gradient-accent" : shift.type === "evening" ? "gradient-navy" : "from-indigo-900 via-purple-900 to-slate-900 bg-gradient-to-r"),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid size-8 place-items-center rounded-lg bg-white/20",
							children: getShiftIcon(shift.type)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "font-display font-bold",
							children: shift.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[10px] text-white/70",
							children: [
								shift.start,
								"–",
								shift.end
							]
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex -space-x-2",
						children: [members.slice(0, 4).map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Avatar, {
							className: "size-7 border-2 border-white/30",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarImage, { src: m.avatar }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFallback, {
								className: "text-[9px]",
								children: m.name[0]
							})]
						}, m.id)), members.length > 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid size-7 place-items-center rounded-full border-2 border-white/30 bg-white/20 text-[9px] font-bold",
							children: ["+", members.length - 4]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 grid grid-cols-3 gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg bg-white/10 p-1.5 text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-sm font-bold",
								children: totalTasks
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[9px] text-white/60",
								children: "Tasks"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg bg-white/10 p-1.5 text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-sm font-bold text-green-300",
								children: completedTasks
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[9px] text-white/60",
								children: "Done"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg bg-white/10 p-1.5 text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-sm font-bold text-amber-300",
								children: pendingTasks
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[9px] text-white/60",
								children: "Pending"
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between text-[9px] text-white/70",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Completion" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-bold",
							children: [rate, "%"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, {
						value: rate,
						className: "mt-0.5 h-1 bg-white/20 [&>*]:bg-white"
					})]
				})
			]
		})
	});
}
function DeptPage() {
	const { user } = useAuth();
	const d = getDepartment(getEmployee(user.id).departmentId);
	const team = employees.filter((emp) => emp.departmentId === d.id);
	const present = team.filter((emp) => emp.status === "active").length;
	const shiftGroups = [...new Set(team.map((m) => m.shiftId))].map((sid) => getShift(sid)).filter(Boolean).map((shift) => {
		const members = team.filter((m) => m.shiftId === shift.id);
		const allShiftTasks = tasks.filter((t) => members.some((m) => m.id === t.assigneeId));
		return {
			shift,
			members,
			totalTasks: allShiftTasks.length,
			completedTasks: allShiftTasks.filter((t) => t.status === "completed").length,
			pendingTasks: allShiftTasks.filter((t) => t.status !== "completed").length,
			tasks: allShiftTasks
		};
	});
	const teamTaskStats = team.map((member) => {
		const memberTasks = tasks.filter((t) => t.assigneeId === member.id);
		return {
			member,
			total: memberTasks.length,
			inProgress: memberTasks.filter((t) => t.status === "in_progress" || t.status === "under_review").length,
			completed: memberTasks.filter((t) => t.status === "completed").length,
			overdue: memberTasks.filter((t) => t.status === "overdue").length,
			tasks: memberTasks
		};
	});
	const totalTasks = teamTaskStats.reduce((a, b) => a + b.total, 0);
	const completedTasks = teamTaskStats.reduce((a, b) => a + b.completed, 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 animate-fade-up",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "My Department",
				subtitle: d.name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-hidden rounded-3xl border bg-card",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "gradient-navy p-6 text-white sm:p-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid size-14 place-items-center rounded-2xl text-white shadow-luxe",
							style: { background: d.color },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "size-6" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl font-bold tracking-tight",
							children: d.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-white/70",
							children: ["Led by ", d.head]
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 grid grid-cols-4 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "Members",
								value: team.length
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "Present",
								value: present
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "Tasks",
								value: totalTasks
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "Completed",
								value: completedTasks
							})
						]
					})]
				})
			}),
			shiftGroups.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
				className: "mb-3 flex items-center gap-2 font-display text-base font-bold",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-4" }), " Shift-wise Overview"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3",
				children: shiftGroups.map(({ shift, members, totalTasks, completedTasks, pendingTasks }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShiftGroupCard, {
					shift,
					members,
					totalTasks,
					completedTasks,
					pendingTasks
				}, shift.id))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
				className: "mb-3 font-display text-base font-bold",
				children: ["Team Members · ", team.length]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3",
				children: team.map((member) => {
					const stats = teamTaskStats.find((s) => s.member.id === member.id);
					const shift = getShift(member.shiftId);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "cursor-pointer rounded-2xl border bg-card p-4 transition hover:shadow-luxe",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Avatar, {
											className: "size-12",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarImage, { src: member.avatar }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFallback, { children: member.name[0] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "truncate font-bold",
													children: member.name
												}), shift && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "shrink-0 text-muted-foreground",
													children: getShiftIcon(shift.type)
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 text-xs text-muted-foreground",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "truncate",
													children: member.id
												}), shift && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px]",
													children: shift.name
												})] })]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
											variant: member.status === "active" ? "default" : member.status === "on_leave" ? "secondary" : "destructive",
											className: "text-[9px]",
											children: member.status === "active" ? "Active" : member.status === "on_leave" ? "Leave" : "Inactive"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 grid grid-cols-3 gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col items-center rounded-lg bg-green-50/50 py-2 dark:bg-green-950/10",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4 text-green-600" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "mt-0.5 text-sm font-bold text-green-600",
													children: stats.completed
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[9px] text-muted-foreground",
													children: "Done"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col items-center rounded-lg bg-amber-50/50 py-2 dark:bg-amber-950/10",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-4 text-amber-600" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "mt-0.5 text-sm font-bold text-amber-600",
													children: stats.inProgress
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[9px] text-muted-foreground",
													children: "Active"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col items-center rounded-lg bg-red-50/50 py-2 dark:bg-red-950/10",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListTodo, { className: "size-4 text-red-600" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "mt-0.5 text-sm font-bold text-red-600",
													children: stats.overdue
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[9px] text-muted-foreground",
													children: "Overdue"
												})
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-[10px]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: "Task completion"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-bold",
											children: [member.taskCompletion, "%"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, {
										value: member.taskCompletion,
										className: "mt-1 h-1"
									})]
								})
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MemberDetailDialog, {
						member,
						tasks: stats.tasks
					})] }, member.id);
				})
			})] })
		]
	});
}
function Stat({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-[10px] uppercase tracking-wider text-white/60",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "font-display text-lg font-bold",
			children: value
		})]
	});
}
//#endregion
export { DeptPage as component };
