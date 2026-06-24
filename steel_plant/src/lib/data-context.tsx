"use client";
import { createContext, useContext, useState, type ReactNode } from "react";
import {
  employees as initialEmployees,
  tasks as initialTasks,
  departments as initialDepartments,
  roles,
  shifts,
  monthlyTrend,
  type Employee,
  type Task,
  type Department,
  type Shift,
  type Role,
  type EmployeeStatus,
  type TaskStatus,
} from "./erp-data";

interface DataCtx {
  employees: Employee[];
  tasks: Task[];
  departments: Department[];
  roles: Role[];
  shifts: Shift[];
  addEmployee: (e: { name: string; email: string; phone: string; departmentId: string; roleId: string; shiftId: string }) => Employee;
  removeEmployee: (id: string) => void;
  updateEmployee: (id: string, data: Partial<Employee>) => void;
  addTask: (t: {
    title: string; description: string; priority: "low" | "medium" | "high" | "critical";
    departmentId: string; assigneeId: string; shiftId: string;
    dueDate: string; estHours: number; status: TaskStatus;
  }) => Task;
  updateTask: (id: string, data: Partial<Task>) => void;
  addDepartment: (d: { name: string; head: string }) => Department;
  removeDepartment: (id: string) => void;
  getEmployeesByDepartment: (deptId: string) => Employee[];
  getEmployeesByShift: (shiftId: string) => Employee[];
  getTasksByDepartment: (deptId: string) => Task[];
  getTasksByEmployee: (empId: string) => Task[];
  getDepartment: (id: string) => Department | undefined;
  getEmployee: (id: string) => Employee | undefined;
  getShift: (id: string) => Shift | undefined;
  monthlyTrend: { m: string; productivity: number; attendance: number }[];
}

const Ctx = createContext<DataCtx | null>(null);

export function DataProvider({ children }: { children: ReactNode }) {
  const [employees, setEmployees] = useState(initialEmployees);
  const [tasks, setTasks] = useState(initialTasks);
  const [departments, setDepartments] = useState(initialDepartments);

  const addEmployee = (e: { name: string; email: string; phone: string; departmentId: string; roleId: string; shiftId: string }) => {
    const lastId = Math.max(...employees.map(emp => parseInt(emp.id.replace("EMP-", ""))));
    const newEmp: Employee = {
      id: `EMP-${(lastId + 1).toString()}`,
      name: e.name,
      email: e.email,
      phone: e.phone,
      departmentId: e.departmentId,
      roleId: e.roleId,
      shiftId: e.shiftId,
      manager: "—",
      joinedAt: new Date().toISOString().slice(0, 10),
      status: "active",
      avatar: `https://i.pravatar.cc/120?img=${(lastId % 70) + 1}`,
      attendance: 100,
      performance: 100,
      taskCompletion: 100,
    };
    setEmployees(prev => [...prev, newEmp]);
    return newEmp;
  };

  const removeEmployee = (id: string) => {
    setEmployees(prev => prev.filter(emp => emp.id !== id));
  };

  const updateEmployee = (id: string, data: Partial<Employee>) => {
    setEmployees(prev => prev.map(emp => emp.id === id ? { ...emp, ...data } : emp));
  };

  const addTask = (t: {
    title: string; description: string; priority: "low" | "medium" | "high" | "critical";
    departmentId: string; assigneeId: string; shiftId: string;
    dueDate: string; estHours: number; status: TaskStatus;
  }) => {
    const lastId = Math.max(...tasks.map(task => parseInt(task.id.replace("TSK-", ""))));
    const newTask: Task = {
      id: `TSK-${(lastId + 1).toString()}`,
      title: t.title,
      description: t.description,
      priority: t.priority,
      departmentId: t.departmentId,
      assigneeId: t.assigneeId,
      shiftId: t.shiftId,
      dueDate: t.dueDate,
      estHours: t.estHours,
      status: t.status,
      progress: t.status === "completed" ? 100 : t.status === "in_progress" ? 30 : t.status === "under_review" ? 80 : 0,
    };
    setTasks(prev => [...prev, newTask]);
    return newTask;
  };

  const updateTask = (id: string, data: Partial<Task>) => {
    setTasks(prev => prev.map(task => task.id === id ? { ...task, ...data } : task));
  };

  const addDepartment = (d: { name: string; head: string }) => {
    const lastNum = Math.max(...departments.map(dep => parseInt(dep.id.replace("d", ""))));
    const colors = ["oklch(0.7 0.19 45)", "oklch(0.74 0.17 52)", "oklch(0.62 0.18 258)", "oklch(0.55 0.16 35)", "oklch(0.68 0.16 152)", "oklch(0.66 0.15 25)", "oklch(0.72 0.18 15)", "oklch(0.58 0.17 190)"];
    const newDept: Department = {
      id: `d${lastNum + 1}`,
      name: d.name,
      head: d.head,
      color: colors[(lastNum) % colors.length],
    };
    setDepartments(prev => [...prev, newDept]);
    return newDept;
  };

  const removeDepartment = (id: string) => {
    setDepartments(prev => prev.filter(d => d.id !== id));
  };

  const getEmployeesByDepartment = (deptId: string) => employees.filter(e => e.departmentId === deptId);
  const getEmployeesByShift = (shiftId: string) => employees.filter(e => e.shiftId === shiftId);
  const getTasksByDepartment = (deptId: string) => tasks.filter(t => t.departmentId === deptId);
  const getTasksByEmployee = (empId: string) => tasks.filter(t => t.assigneeId === empId);
  const getDepartment = (id: string) => departments.find(d => d.id === id);
  const getEmployee = (id: string) => employees.find(e => e.id === id);
  const getShift = (id: string) => shifts.find(s => s.id === id);

  return (
    <Ctx.Provider value={{
      employees, tasks, departments, roles, shifts,
      addEmployee, removeEmployee, updateEmployee,
      addTask, updateTask,
      addDepartment, removeDepartment,
      getEmployeesByDepartment, getEmployeesByShift,
      getTasksByDepartment, getTasksByEmployee,
      getDepartment, getEmployee, getShift,
      monthlyTrend,
    }}>
      {children}
    </Ctx.Provider>
  );
}

export function useData() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useData must be used within <DataProvider>");
  return ctx;
}
