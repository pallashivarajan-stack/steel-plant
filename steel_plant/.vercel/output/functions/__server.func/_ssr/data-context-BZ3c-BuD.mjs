import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { a as employees, d as roles, f as shifts, i as departments, m as tasks, u as monthlyTrend } from "./erp-data-0Io2E6D-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/data-context-BZ3c-BuD.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Ctx = (0, import_react.createContext)(null);
function DataProvider({ children }) {
	const [employees$1, setEmployees] = (0, import_react.useState)(employees);
	const [tasks$1, setTasks] = (0, import_react.useState)(tasks);
	const [departments$1, setDepartments] = (0, import_react.useState)(departments);
	const addEmployee = (e) => {
		const lastId = Math.max(...employees$1.map((emp) => parseInt(emp.id.replace("EMP-", ""))));
		const newEmp = {
			id: `EMP-${(lastId + 1).toString()}`,
			name: e.name,
			email: e.email,
			phone: e.phone,
			departmentId: e.departmentId,
			roleId: e.roleId,
			shiftId: e.shiftId,
			manager: "—",
			joinedAt: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
			status: "active",
			avatar: `https://i.pravatar.cc/120?img=${lastId % 70 + 1}`,
			attendance: 100,
			performance: 100,
			taskCompletion: 100
		};
		setEmployees((prev) => [...prev, newEmp]);
		return newEmp;
	};
	const removeEmployee = (id) => {
		setEmployees((prev) => prev.filter((emp) => emp.id !== id));
	};
	const updateEmployee = (id, data) => {
		setEmployees((prev) => prev.map((emp) => emp.id === id ? {
			...emp,
			...data
		} : emp));
	};
	const addTask = (t) => {
		const newTask = {
			id: `TSK-${(Math.max(...tasks$1.map((task) => parseInt(task.id.replace("TSK-", "")))) + 1).toString()}`,
			title: t.title,
			description: t.description,
			priority: t.priority,
			departmentId: t.departmentId,
			assigneeId: t.assigneeId,
			shiftId: t.shiftId,
			dueDate: t.dueDate,
			estHours: t.estHours,
			status: t.status,
			progress: t.status === "completed" ? 100 : t.status === "in_progress" ? 30 : t.status === "under_review" ? 80 : 0
		};
		setTasks((prev) => [...prev, newTask]);
		return newTask;
	};
	const updateTask = (id, data) => {
		setTasks((prev) => prev.map((task) => task.id === id ? {
			...task,
			...data
		} : task));
	};
	const addDepartment = (d) => {
		const lastNum = Math.max(...departments$1.map((dep) => parseInt(dep.id.replace("d", ""))));
		const colors = [
			"oklch(0.7 0.19 45)",
			"oklch(0.74 0.17 52)",
			"oklch(0.62 0.18 258)",
			"oklch(0.55 0.16 35)",
			"oklch(0.68 0.16 152)",
			"oklch(0.66 0.15 25)",
			"oklch(0.72 0.18 15)",
			"oklch(0.58 0.17 190)"
		];
		const newDept = {
			id: `d${lastNum + 1}`,
			name: d.name,
			head: d.head,
			color: colors[lastNum % colors.length]
		};
		setDepartments((prev) => [...prev, newDept]);
		return newDept;
	};
	const removeDepartment = (id) => {
		setDepartments((prev) => prev.filter((d) => d.id !== id));
	};
	const getEmployeesByDepartment = (deptId) => employees$1.filter((e) => e.departmentId === deptId);
	const getEmployeesByShift = (shiftId) => employees$1.filter((e) => e.shiftId === shiftId);
	const getTasksByDepartment = (deptId) => tasks$1.filter((t) => t.departmentId === deptId);
	const getTasksByEmployee = (empId) => tasks$1.filter((t) => t.assigneeId === empId);
	const getDepartment = (id) => departments$1.find((d) => d.id === id);
	const getEmployee = (id) => employees$1.find((e) => e.id === id);
	const getShift = (id) => shifts.find((s) => s.id === id);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ctx.Provider, {
		value: {
			employees: employees$1,
			tasks: tasks$1,
			departments: departments$1,
			roles,
			shifts,
			addEmployee,
			removeEmployee,
			updateEmployee,
			addTask,
			updateTask,
			addDepartment,
			removeDepartment,
			getEmployeesByDepartment,
			getEmployeesByShift,
			getTasksByDepartment,
			getTasksByEmployee,
			getDepartment,
			getEmployee,
			getShift,
			monthlyTrend
		},
		children
	});
}
function useData() {
	const ctx = (0, import_react.useContext)(Ctx);
	if (!ctx) throw new Error("useData must be used within <DataProvider>");
	return ctx;
}
//#endregion
export { useData as n, DataProvider as t };
