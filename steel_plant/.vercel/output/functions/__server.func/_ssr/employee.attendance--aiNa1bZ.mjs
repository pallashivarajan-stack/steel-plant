import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { n as useAuth } from "./auth-aqe3FyN-.mjs";
import { r as cn } from "./button-Bb96cEhM.mjs";
import { n as AvatarFallback, r as AvatarImage, t as Avatar } from "./avatar-Dcbxda7f.mjs";
import { C as LogIn, H as CalendarDays, N as Clock, S as LogOut, i as UserCheck, r as UserX, y as PlaneTakeoff } from "../_libs/lucide-react.mjs";
import { n as PageHeader } from "./portal-shell-BKxPKSQS.mjs";
import { a as employees, l as getShift, n as attendanceForEmployee, o as getDepartment, s as getEmployee } from "./erp-data-0Io2E6D-.mjs";
import { t as StatCard } from "./stat-card-Co6mNkPA.mjs";
import { t as Calendar$1 } from "./calendar-WZVXAgp8.mjs";
import { t as Badge } from "./badge-DkaO4Qf4.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/employee.attendance--aiNa1bZ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function getAttendanceOnDate(empId, date) {
	const today = /* @__PURE__ */ new Date();
	today.setHours(0, 0, 0, 0);
	const target = new Date(date);
	target.setHours(0, 0, 0, 0);
	const diffDays = Math.round((today.getTime() - target.getTime()) / (1e3 * 60 * 60 * 24));
	if (diffDays < 0 || diffDays > 29) return {
		id: `${empId}-${diffDays}`,
		employeeId: empId,
		date: target.toISOString().slice(0, 10),
		status: "present"
	};
	const day = target.getDay();
	let status = "present";
	if (day === 0) status = "holiday";
	else if (diffDays % 11 === 0) status = "leave";
	else if (diffDays % 17 === 0) status = "absent";
	const checkH = 8 + (diffDays * 7 + empId.length) % 3;
	const checkM = (diffDays * 13 + empId.length * 5) % 60;
	return {
		id: `${empId}-${diffDays}`,
		employeeId: empId,
		date: target.toISOString().slice(0, 10),
		status,
		checkIn: status === "present" ? `${checkH}:${checkM.toString().padStart(2, "0")}` : void 0,
		checkOut: status === "present" ? `${checkH + 8 + diffDays % 3}:${((checkM + 37) % 60).toString().padStart(2, "0")}` : void 0
	};
}
function AttPage() {
	const { user } = useAuth();
	const emp = getEmployee(user.id);
	const dept = getDepartment(emp.departmentId);
	const team = employees.filter((e) => e.departmentId === emp.departmentId);
	const [selectedDate, setSelectedDate] = (0, import_react.useState)(/* @__PURE__ */ new Date());
	const myRecords = attendanceForEmployee(emp.id);
	const present = myRecords.filter((r) => r.status === "present").length;
	const absent = myRecords.filter((r) => r.status === "absent").length;
	const leave = myRecords.filter((r) => r.status === "leave").length;
	const holiday = myRecords.filter((r) => r.status === "holiday").length;
	const myAttendance = getAttendanceOnDate(emp.id, selectedDate);
	const teamAttendance = team.map((member) => ({
		member,
		record: getAttendanceOnDate(member.id, selectedDate)
	}));
	const presentToday = teamAttendance.filter((t) => t.record.status === "present").length;
	const statusColor = {
		present: "bg-[oklch(0.68_0.16_152)]",
		absent: "bg-destructive",
		leave: "bg-[oklch(0.82_0.16_80)]",
		holiday: "bg-[oklch(0.62_0.18_258)]"
	};
	const statusLabel = {
		present: "Present",
		absent: "Absent",
		leave: "On Leave",
		holiday: "Holiday"
	};
	const presentDates = myRecords.filter((r) => r.status === "present").map((r) => new Date(r.date));
	const absentDates = myRecords.filter((r) => r.status === "absent").map((r) => new Date(r.date));
	const leaveDates = myRecords.filter((r) => r.status === "leave").map((r) => new Date(r.date));
	const holidayDates = myRecords.filter((r) => r.status === "holiday").map((r) => new Date(r.date));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 animate-fade-up",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Attendance Sheet",
				subtitle: `${dept.name} · ${team.length} members`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-4 md:grid-cols-4",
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
						label: "Leave",
						value: leave,
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlaneTakeoff, { className: "size-5" }),
						accent: "violet",
						trend: "flat"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Holidays",
						value: holiday,
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "size-5" }),
						accent: "navy",
						trend: "flat"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 gap-6 xl:grid-cols-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "xl:col-span-3 overflow-hidden rounded-2xl border bg-card p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-base font-bold",
							children: "Attendance Calendar"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Click a date to view team attendance"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2 text-[10px]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2.5 rounded-full bg-[oklch(0.68_0.16_152)]" }), " Present"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2.5 rounded-full bg-destructive" }), " Absent"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2.5 rounded-full bg-[oklch(0.82_0.16_80)]" }), " Leave"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2.5 rounded-full bg-[oklch(0.62_0.18_258)]" }), " Holiday"]
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar$1, {
							mode: "single",
							selected: selectedDate,
							onSelect: (d) => d && setSelectedDate(d),
							modifiers: {
								present: presentDates,
								absent: absentDates,
								leave: leaveDates,
								holiday: holidayDates
							},
							modifiersStyles: {
								present: {
									backgroundColor: "oklch(0.68 0.16 152)",
									color: "white",
									borderRadius: "9999px"
								},
								absent: {
									backgroundColor: "#ef4444",
									color: "white",
									borderRadius: "9999px"
								},
								leave: {
									backgroundColor: "oklch(0.82 0.16 80)",
									color: "oklch(0.2 0.04 60)",
									borderRadius: "9999px"
								},
								holiday: {
									backgroundColor: "oklch(0.62 0.18 258)",
									color: "white",
									borderRadius: "9999px"
								}
							},
							className: "[&_.rdp-day_button]:text-[13px] [&_.rdp-month]:w-full"
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "xl:col-span-2 space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-hidden rounded-2xl border bg-card",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: cn("p-4 text-white", myAttendance.status === "present" && "bg-[oklch(0.55_0.16_152)]", myAttendance.status === "absent" && "bg-red-600", myAttendance.status === "leave" && "bg-[oklch(0.72_0.16_80)] text-[oklch(0.2_0.04_60)]", myAttendance.status === "holiday" && "bg-[oklch(0.52_0.18_258)]"),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Avatar, {
											className: "size-12 border-2 border-white/40",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarImage, { src: emp.avatar }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFallback, {
												className: "text-sm",
												children: emp.name[0]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-sm font-bold",
											children: emp.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs text-white/70",
											children: [
												emp.id,
												" · ",
												emp.shiftId.replace("s", "Shift ")
											]
										})] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: myAttendance.status === "present" ? "default" : myAttendance.status === "absent" ? "destructive" : "secondary",
										className: cn("text-[10px]", myAttendance.status === "present" && "bg-white/20 text-white hover:bg-white/30", myAttendance.status === "leave" && "bg-white/40"),
										children: statusLabel[myAttendance.status]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 text-xs text-white/80",
									children: selectedDate.toLocaleDateString(void 0, {
										weekday: "long",
										month: "long",
										day: "numeric",
										year: "numeric"
									})
								}),
								myAttendance.checkIn && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2 flex gap-4 text-xs text-white/80",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { className: "size-3" }),
											" In: ",
											myAttendance.checkIn
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-3" }),
											" Out: ",
											myAttendance.checkOut
										]
									})]
								})
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border bg-card p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-3 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-sm font-bold",
								children: "Team Attendance"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs text-muted-foreground",
								children: [
									presentToday,
									" / ",
									team.length,
									" present"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [teamAttendance.sort((a, b) => {
								const order = [
									"present",
									"leave",
									"absent",
									"holiday"
								];
								return order.indexOf(a.record.status) - order.indexOf(b.record.status);
							}).map(({ member, record }) => {
								const shift = getShift(member.shiftId);
								const isMe = member.id === emp.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: cn("flex items-center gap-3 rounded-xl p-2.5 transition", isMe ? "bg-primary/5 ring-1 ring-primary/20" : "hover:bg-secondary/50"),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Avatar, {
											className: cn("size-9", isMe && "ring-2 ring-primary"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarImage, { src: member.avatar }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFallback, {
												className: "text-[10px]",
												children: member.name[0]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 text-sm",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "truncate font-semibold",
													children: member.name
												}), isMe && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[9px] text-muted-foreground",
													children: "(You)"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 text-[10px] text-muted-foreground",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: shift?.name ?? "—" }), record.checkIn && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-2.5" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
														record.checkIn,
														" – ",
														record.checkOut
													] })
												] })]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("size-2.5 rounded-full", statusColor[record.status]) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: cn("text-[11px] font-semibold", record.status === "present" && "text-green-600", record.status === "absent" && "text-red-600", record.status === "leave" && "text-amber-600", record.status === "holiday" && "text-blue-600"),
												children: statusLabel[record.status]
											})]
										})
									]
								}, member.id);
							}), teamAttendance.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "py-6 text-center text-sm text-muted-foreground",
								children: "No team members found."
							})]
						})]
					})]
				})]
			})
		]
	});
}
//#endregion
export { AttPage as component };
