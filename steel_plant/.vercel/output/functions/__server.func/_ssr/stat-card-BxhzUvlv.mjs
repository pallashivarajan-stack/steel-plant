import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { r as cn } from "./button-CCQEfgNs.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/stat-card-BxhzUvlv.js
var import_jsx_runtime = require_jsx_runtime();
var accentMap = {
	navy: "from-[oklch(0.22_0.06_255)] to-[oklch(0.32_0.09_262)]",
	orange: "from-[oklch(0.78_0.17_55)] to-[oklch(0.66_0.18_38)]",
	green: "from-[oklch(0.68_0.16_152)] to-[oklch(0.55_0.14_160)]",
	violet: "from-[oklch(0.62_0.18_295)] to-[oklch(0.5_0.18_290)]",
	sky: "from-[oklch(0.7_0.14_220)] to-[oklch(0.55_0.14_230)]"
};
function StatCard({ label, value, delta, icon, trend = "up", accent = "navy" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "group relative overflow-hidden rounded-2xl border bg-card p-5 shadow-sm transition hover:shadow-luxe",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: cn("absolute -right-10 -top-10 size-32 rounded-full bg-gradient-to-br opacity-15 blur-2xl transition group-hover:opacity-30", accentMap[accent]) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium uppercase tracking-wider text-muted-foreground",
					children: label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 font-display text-3xl font-bold tracking-tight",
					children: value
				})] }), icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: cn("grid size-11 place-items-center rounded-xl bg-gradient-to-br text-white shadow-md", accentMap[accent]),
					children: icon
				})]
			}),
			delta && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: cn("mt-4 inline-flex items-center gap-1 text-xs font-semibold", trend === "up" ? "text-[oklch(0.55_0.14_152)]" : trend === "down" ? "text-destructive" : "text-muted-foreground"),
				children: [
					trend === "up" ? "▲" : trend === "down" ? "▼" : "■",
					" ",
					delta
				]
			})
		]
	});
}
//#endregion
export { StatCard as t };
