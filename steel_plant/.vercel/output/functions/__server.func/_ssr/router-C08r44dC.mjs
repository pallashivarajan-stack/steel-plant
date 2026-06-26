import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { t as AuthProvider } from "./auth-aqe3FyN-.mjs";
import { F as useRouter, O as redirect, c as HeadContent, d as createRouter, f as Outlet, g as Link, h as createRootRouteWithContext, m as createFileRoute, p as lazyRouteComponent, s as Scripts } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as DataProvider } from "./data-context-BZ3c-BuD.mjs";
import { t as Route$19 } from "./admin.departments._departmentId-Chjz3-gV.mjs";
import { t as Route$20 } from "./admin.shifts._shiftId-DSzxT1lR.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-C08r44dC.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-D_7pFv1G.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
}
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$18 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Steel Plant ERP" },
			{
				name: "description",
				content: "Vizag Steel Works — Enterprise Resource Planning Portal"
			},
			{
				name: "author",
				content: "Vizag Steel Works"
			},
			{
				property: "og:title",
				content: "Steel Plant ERP"
			},
			{
				property: "og:description",
				content: "Vizag Steel Works — Enterprise Resource Planning Portal"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary"
			},
			{
				name: "twitter:site",
				content: "@VizagSteel"
			}
		],
		links: [
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Urbanist:wght@300;400;500;600;700;800;900&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$18.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DataProvider, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
			richColors: true,
			position: "top-right"
		})] }) })
	});
}
var $$splitComponentImporter$17 = () => import("./login-DsCQc18G.mjs");
var Route$17 = createFileRoute("/login")({
	head: () => ({ meta: [{ title: "Vizag Steel Works — Enterprise Access Portal" }, {
		name: "description",
		content: "Secure access to production systems, operational dashboards, and workforce management at Vizag Steel Works."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$17, "component")
});
var $$splitComponentImporter$16 = () => import("./employee-DjyO0y6T.mjs");
var Route$16 = createFileRoute("/employee")({
	beforeLoad: () => {
		if (typeof window === "undefined") return;
		try {
			if (!localStorage.getItem("nexora.auth")) throw redirect({ to: "/login" });
		} catch (e) {
			if (e.isRedirect) throw e;
		}
	},
	component: lazyRouteComponent($$splitComponentImporter$16, "component")
});
var $$splitComponentImporter$15 = () => import("./admin-DTvyQ24L.mjs");
var Route$15 = createFileRoute("/admin")({
	beforeLoad: () => {
		if (typeof window === "undefined") return;
		try {
			const raw = localStorage.getItem("nexora.auth");
			if (!raw) throw redirect({ to: "/login" });
			if (JSON.parse(raw).role !== "admin") throw redirect({ to: "/employee" });
		} catch (e) {
			if (e.isRedirect) throw e;
		}
	},
	component: lazyRouteComponent($$splitComponentImporter$15, "component")
});
var $$splitComponentImporter$14 = () => import("./routes-DTEZEvkE.mjs");
var Route$14 = createFileRoute("/")({
	beforeLoad: () => {
		throw redirect({ to: "/login" });
	},
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
var $$splitComponentImporter$13 = () => import("./employee.index-CKR-Ul5J.mjs");
var Route$13 = createFileRoute("/employee/")({ component: lazyRouteComponent($$splitComponentImporter$13, "component") });
var $$splitComponentImporter$12 = () => import("./admin.index-PyrTWoMJ.mjs");
var Route$12 = createFileRoute("/admin/")({ component: lazyRouteComponent($$splitComponentImporter$12, "component") });
var $$splitComponentImporter$11 = () => import("./employee.tasks-D-dpAdMJ.mjs");
var Route$11 = createFileRoute("/employee/tasks")({ component: lazyRouteComponent($$splitComponentImporter$11, "component") });
var $$splitComponentImporter$10 = () => import("./employee.shift-B7R7lWCK.mjs");
var Route$10 = createFileRoute("/employee/shift")({ component: lazyRouteComponent($$splitComponentImporter$10, "component") });
var $$splitComponentImporter$9 = () => import("./employee.performance-B8r59wT8.mjs");
var Route$9 = createFileRoute("/employee/performance")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
var $$splitComponentImporter$8 = () => import("./employee.department-DjVr-ph4.mjs");
var Route$8 = createFileRoute("/employee/department")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
var $$splitComponentImporter$7 = () => import("./employee.attendance--aiNa1bZ.mjs");
var Route$7 = createFileRoute("/employee/attendance")({ component: lazyRouteComponent($$splitComponentImporter$7, "component") });
var $$splitComponentImporter$6 = () => import("./admin.tasks-UW78b7av.mjs");
var Route$6 = createFileRoute("/admin/tasks")({ component: lazyRouteComponent($$splitComponentImporter$6, "component") });
var $$splitComponentImporter$5 = () => import("./admin.shifts-BJWGQ7au.mjs");
var Route$5 = createFileRoute("/admin/shifts")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
var $$splitComponentImporter$4 = () => import("./admin.reports-CTX5wrSK.mjs");
var Route$4 = createFileRoute("/admin/reports")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("./admin.performance-CbmRrcrU.mjs");
var Route$3 = createFileRoute("/admin/performance")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./admin.employees-CvFi3TkQ.mjs");
var Route$2 = createFileRoute("/admin/employees")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./admin.departments-DghEIxw-.mjs");
var Route$1 = createFileRoute("/admin/departments")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("./admin.attendance-BNYad16l.mjs");
var Route = createFileRoute("/admin/attendance")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var LoginRoute = Route$17.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => Route$18
});
var EmployeeRoute = Route$16.update({
	id: "/employee",
	path: "/employee",
	getParentRoute: () => Route$18
});
var AdminRoute = Route$15.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => Route$18
});
var IndexRoute = Route$14.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$18
});
var EmployeeIndexRoute = Route$13.update({
	id: "/",
	path: "/",
	getParentRoute: () => EmployeeRoute
});
var AdminIndexRoute = Route$12.update({
	id: "/",
	path: "/",
	getParentRoute: () => AdminRoute
});
var EmployeeTasksRoute = Route$11.update({
	id: "/tasks",
	path: "/tasks",
	getParentRoute: () => EmployeeRoute
});
var EmployeeShiftRoute = Route$10.update({
	id: "/shift",
	path: "/shift",
	getParentRoute: () => EmployeeRoute
});
var EmployeePerformanceRoute = Route$9.update({
	id: "/performance",
	path: "/performance",
	getParentRoute: () => EmployeeRoute
});
var EmployeeDepartmentRoute = Route$8.update({
	id: "/department",
	path: "/department",
	getParentRoute: () => EmployeeRoute
});
var EmployeeAttendanceRoute = Route$7.update({
	id: "/attendance",
	path: "/attendance",
	getParentRoute: () => EmployeeRoute
});
var AdminTasksRoute = Route$6.update({
	id: "/tasks",
	path: "/tasks",
	getParentRoute: () => AdminRoute
});
var AdminShiftsRoute = Route$5.update({
	id: "/shifts",
	path: "/shifts",
	getParentRoute: () => AdminRoute
});
var AdminReportsRoute = Route$4.update({
	id: "/reports",
	path: "/reports",
	getParentRoute: () => AdminRoute
});
var AdminPerformanceRoute = Route$3.update({
	id: "/performance",
	path: "/performance",
	getParentRoute: () => AdminRoute
});
var AdminEmployeesRoute = Route$2.update({
	id: "/employees",
	path: "/employees",
	getParentRoute: () => AdminRoute
});
var AdminDepartmentsRoute = Route$1.update({
	id: "/departments",
	path: "/departments",
	getParentRoute: () => AdminRoute
});
var AdminAttendanceRoute = Route.update({
	id: "/attendance",
	path: "/attendance",
	getParentRoute: () => AdminRoute
});
var AdminShiftsShiftIdRoute = Route$20.update({
	id: "/$shiftId",
	path: "/$shiftId",
	getParentRoute: () => AdminShiftsRoute
});
var AdminDepartmentsRouteChildren = { AdminDepartmentsDepartmentIdRoute: Route$19.update({
	id: "/$departmentId",
	path: "/$departmentId",
	getParentRoute: () => AdminDepartmentsRoute
}) };
var AdminDepartmentsRouteWithChildren = AdminDepartmentsRoute._addFileChildren(AdminDepartmentsRouteChildren);
var AdminShiftsRouteChildren = { AdminShiftsShiftIdRoute };
var AdminRouteChildren = {
	AdminAttendanceRoute,
	AdminDepartmentsRoute: AdminDepartmentsRouteWithChildren,
	AdminEmployeesRoute,
	AdminPerformanceRoute,
	AdminReportsRoute,
	AdminShiftsRoute: AdminShiftsRoute._addFileChildren(AdminShiftsRouteChildren),
	AdminTasksRoute,
	AdminIndexRoute
};
var AdminRouteWithChildren = AdminRoute._addFileChildren(AdminRouteChildren);
var EmployeeRouteChildren = {
	EmployeeAttendanceRoute,
	EmployeeDepartmentRoute,
	EmployeePerformanceRoute,
	EmployeeShiftRoute,
	EmployeeTasksRoute,
	EmployeeIndexRoute
};
var rootRouteChildren = {
	IndexRoute,
	AdminRoute: AdminRouteWithChildren,
	EmployeeRoute: EmployeeRoute._addFileChildren(EmployeeRouteChildren),
	LoginRoute
};
var routeTree = Route$18._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
