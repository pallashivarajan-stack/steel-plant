import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";
import { PageHeader } from "@/components/erp/portal-shell";
import {
  getEmployee,
  getDepartment,
  getShift,
  employees as allEmployees,
  attendanceForEmployee,
  type AttendanceRecord,
  type AttendanceStatus,
} from "@/lib/erp-data";
import { StatCard } from "@/components/erp/stat-card";
import { Calendar } from "@/components/ui/calendar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { UserCheck, UserX, PlaneTakeoff, CalendarDays, Clock, LogIn, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/employee/attendance")({ component: AttPage });

function getAttendanceOnDate(empId: string, date: Date): AttendanceRecord {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(date);
  target.setHours(0, 0, 0, 0);
  const diffDays = Math.round(
    (today.getTime() - target.getTime()) / (1000 * 60 * 60 * 24),
  );

  if (diffDays < 0 || diffDays > 29) {
    return {
      id: `${empId}-${diffDays}`,
      employeeId: empId,
      date: target.toISOString().slice(0, 10),
      status: "present",
    };
  }

  const day = target.getDay();
  let status: AttendanceStatus = "present";
  if (day === 0) status = "holiday";
  else if (diffDays % 11 === 0) status = "leave";
  else if (diffDays % 17 === 0) status = "absent";

  const checkH = 8 + ((diffDays * 7 + empId.length) % 3);
  const checkM = (diffDays * 13 + empId.length * 5) % 60;

  return {
    id: `${empId}-${diffDays}`,
    employeeId: empId,
    date: target.toISOString().slice(0, 10),
    status,
    checkIn: status === "present" ? `${checkH}:${checkM.toString().padStart(2, "0")}` : undefined,
    checkOut:
      status === "present"
        ? `${checkH + 8 + (diffDays % 3)}:${((checkM + 37) % 60).toString().padStart(2, "0")}`
        : undefined,
  };
}

function AttPage() {
  const { user } = useAuth();
  const emp = getEmployee(user!.id)!;
  const dept = getDepartment(emp.departmentId)!;
  const team = allEmployees.filter((e) => e.departmentId === emp.departmentId);

  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  const myRecords = attendanceForEmployee(emp.id);

  const present = myRecords.filter((r) => r.status === "present").length;
  const absent = myRecords.filter((r) => r.status === "absent").length;
  const leave = myRecords.filter((r) => r.status === "leave").length;
  const holiday = myRecords.filter((r) => r.status === "holiday").length;

  const myAttendance = getAttendanceOnDate(emp.id, selectedDate);

  const teamAttendance = team.map((member) => ({
    member,
    record: getAttendanceOnDate(member.id, selectedDate),
  }));

  const presentToday = teamAttendance.filter(
    (t) => t.record.status === "present",
  ).length;

  const statusColor: Record<string, string> = {
    present: "bg-[oklch(0.68_0.16_152)]",
    absent: "bg-destructive",
    leave: "bg-[oklch(0.82_0.16_80)]",
    holiday: "bg-[oklch(0.62_0.18_258)]",
  };

  const statusLabel: Record<string, string> = {
    present: "Present",
    absent: "Absent",
    leave: "On Leave",
    holiday: "Holiday",
  };

  const presentDates = myRecords
    .filter((r) => r.status === "present")
    .map((r) => new Date(r.date));
  const absentDates = myRecords
    .filter((r) => r.status === "absent")
    .map((r) => new Date(r.date));
  const leaveDates = myRecords
    .filter((r) => r.status === "leave")
    .map((r) => new Date(r.date));
  const holidayDates = myRecords
    .filter((r) => r.status === "holiday")
    .map((r) => new Date(r.date));

  return (
    <div className="space-y-6 animate-fade-up">
      <PageHeader
        title="Attendance Sheet"
        subtitle={`${dept.name} · ${team.length} members`}
      />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard
          label="Present"
          value={present}
          icon={<UserCheck className="size-5" />}
          accent="green"
        />
        <StatCard
          label="Absent"
          value={absent}
          icon={<UserX className="size-5" />}
          accent="orange"
          trend="down"
        />
        <StatCard
          label="Leave"
          value={leave}
          icon={<PlaneTakeoff className="size-5" />}
          accent="violet"
          trend="flat"
        />
        <StatCard
          label="Holidays"
          value={holiday}
          icon={<CalendarDays className="size-5" />}
          accent="navy"
          trend="flat"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        {/* Calendar */}
        <div className="xl:col-span-3 overflow-hidden rounded-2xl border bg-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-display text-base font-bold">Attendance Calendar</h3>
              <p className="text-xs text-muted-foreground">Click a date to view team attendance</p>
            </div>
            <div className="flex flex-wrap gap-2 text-[10px]">
              <span className="inline-flex items-center gap-1">
                <span className="size-2.5 rounded-full bg-[oklch(0.68_0.16_152)]" /> Present
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="size-2.5 rounded-full bg-destructive" /> Absent
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="size-2.5 rounded-full bg-[oklch(0.82_0.16_80)]" /> Leave
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="size-2.5 rounded-full bg-[oklch(0.62_0.18_258)]" /> Holiday
              </span>
            </div>
          </div>

          <div className="flex justify-center">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={(d) => d && setSelectedDate(d)}
              modifiers={{
                present: presentDates,
                absent: absentDates,
                leave: leaveDates,
                holiday: holidayDates,
              }}
              modifiersStyles={{
                present: {
                  backgroundColor: "oklch(0.68 0.16 152)",
                  color: "white",
                  borderRadius: "9999px",
                },
                absent: {
                  backgroundColor: "#ef4444",
                  color: "white",
                  borderRadius: "9999px",
                },
                leave: {
                  backgroundColor: "oklch(0.82 0.16 80)",
                  color: "oklch(0.2 0.04 60)",
                  borderRadius: "9999px",
                },
                holiday: {
                  backgroundColor: "oklch(0.62 0.18 258)",
                  color: "white",
                  borderRadius: "9999px",
                },
              }}
              className="[&_.rdp-day_button]:text-[13px] [&_.rdp-month]:w-full"
            />
          </div>
        </div>

        {/* Selected date detail */}
        <div className="xl:col-span-2 space-y-4">
          {/* My status card */}
          <div className="overflow-hidden rounded-2xl border bg-card">
            <div
              className={cn(
                "p-4 text-white",
                myAttendance.status === "present" && "bg-[oklch(0.55_0.16_152)]",
                myAttendance.status === "absent" && "bg-red-600",
                myAttendance.status === "leave" && "bg-[oklch(0.72_0.16_80)] text-[oklch(0.2_0.04_60)]",
                myAttendance.status === "holiday" && "bg-[oklch(0.52_0.18_258)]",
              )}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="size-12 border-2 border-white/40">
                    <AvatarImage src={emp.avatar} />
                    <AvatarFallback className="text-sm">{emp.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="text-sm font-bold">{emp.name}</div>
                    <div className="text-xs text-white/70">{emp.id} · {emp.shiftId.replace("s", "Shift ")}</div>
                  </div>
                </div>
                <Badge
                  variant={
                    myAttendance.status === "present"
                      ? "default"
                      : myAttendance.status === "absent"
                        ? "destructive"
                        : "secondary"
                  }
                  className={cn(
                    "text-[10px]",
                    myAttendance.status === "present" && "bg-white/20 text-white hover:bg-white/30",
                    myAttendance.status === "leave" && "bg-white/40",
                  )}
                >
                  {statusLabel[myAttendance.status]}
                </Badge>
              </div>
              <div className="mt-3 text-xs text-white/80">
                {selectedDate.toLocaleDateString(undefined, {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </div>
              {myAttendance.checkIn && (
                <div className="mt-2 flex gap-4 text-xs text-white/80">
                  <span className="inline-flex items-center gap-1">
                    <LogIn className="size-3" /> In: {myAttendance.checkIn}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <LogOut className="size-3" /> Out: {myAttendance.checkOut}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Team attendance table */}
          <div className="rounded-2xl border bg-card p-4">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-display text-sm font-bold">
                Team Attendance
              </h3>
              <span className="text-xs text-muted-foreground">
                {presentToday} / {team.length} present
              </span>
            </div>

            <div className="space-y-2">
              {teamAttendance
                .sort((a, b) => {
                  const order = ["present", "leave", "absent", "holiday"];
                  return order.indexOf(a.record.status) - order.indexOf(b.record.status);
                })
                .map(({ member, record }) => {
                  const shift = getShift(member.shiftId);
                  const isMe = member.id === emp.id;
                  return (
                    <div
                      key={member.id}
                      className={cn(
                        "flex items-center gap-3 rounded-xl p-2.5 transition",
                        isMe
                          ? "bg-primary/5 ring-1 ring-primary/20"
                          : "hover:bg-secondary/50",
                      )}
                    >
                      <Avatar className={cn("size-9", isMe && "ring-2 ring-primary")}>
                        <AvatarImage src={member.avatar} />
                        <AvatarFallback className="text-[10px]">{member.name[0]}</AvatarFallback>
                      </Avatar>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 text-sm">
                          <span className="truncate font-semibold">{member.name}</span>
                          {isMe && (
                            <span className="text-[9px] text-muted-foreground">(You)</span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                          <span>{shift?.name ?? "—"}</span>
                          {record.checkIn && (
                            <>
                              <span>·</span>
                              <Clock className="size-2.5" />
                              <span>{record.checkIn} – {record.checkOut}</span>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            "size-2.5 rounded-full",
                            statusColor[record.status],
                          )}
                        />
                        <span
                          className={cn(
                            "text-[11px] font-semibold",
                            record.status === "present" && "text-green-600",
                            record.status === "absent" && "text-red-600",
                            record.status === "leave" && "text-amber-600",
                            record.status === "holiday" && "text-blue-600",
                          )}
                        >
                          {statusLabel[record.status]}
                        </span>
                      </div>
                    </div>
                  );
                })}

              {teamAttendance.length === 0 && (
                <div className="py-6 text-center text-sm text-muted-foreground">
                  No team members found.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
