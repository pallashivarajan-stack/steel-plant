import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { n as useAuth } from "./auth-aqe3FyN-.mjs";
import { r as cn, t as Button } from "./button-Bb96cEhM.mjs";
import { P as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as Eye, B as Check, D as KeyRound, O as IdCard, Y as UserRound, j as EyeOff, m as Shield, q as ArrowRight } from "../_libs/lucide-react.mjs";
import { n as CheckboxIndicator, t as Checkbox$1 } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-DsCQc18G.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Checkbox = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox$1, {
	ref,
	className: cn("grid place-content-center peer h-4 w-4 shrink-0 rounded-sm border border-primary shadow cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckboxIndicator, {
		className: cn("grid place-content-center text-current"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" })
	})
}));
Checkbox.displayName = Checkbox$1.displayName;
var steel_plant_hero_default = "/assets/steel-plant-hero-D9hbVmef.jpg";
var hero_default = "/assets/hero-CPHa_QD1.mp4";
function BrandMark({ className = "size-10" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("relative grid place-items-center rounded-xl bg-[#0d0d0d] ring-1 ring-white/10", className),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 24 24",
			className: "size-[58%]",
			fill: "none",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M3 20h18",
					stroke: "#9a9a9a",
					strokeWidth: "1.5",
					strokeLinecap: "round"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "4",
					y: "11",
					width: "3.5",
					height: "9",
					rx: "0.5",
					fill: "#d6d6d6"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "9",
					y: "7",
					width: "3.5",
					height: "13",
					rx: "0.5",
					fill: "#d6d6d6"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "14",
					y: "13",
					width: "3.5",
					height: "7",
					rx: "0.5",
					fill: "#d6d6d6"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M5.75 11V8M10.75 7V3.5M15.75 13V9",
					stroke: "#FF8C24",
					strokeWidth: "1.5",
					strokeLinecap: "round"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "5.75",
					cy: "8",
					r: "1",
					fill: "#FF8C24"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "10.75",
					cy: "3.5",
					r: "1",
					fill: "#FF8C24"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "15.75",
					cy: "9",
					r: "1",
					fill: "#FF8C24"
				})
			]
		})
	});
}
function FloatingField({ id, label, type = "text", value, onChange, icon: Icon, autoComplete, rightSlot }) {
	const [focused, setFocused] = (0, import_react.useState)(false);
	const active = focused || value.length > 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("group relative rounded-2xl border bg-white/[0.03] transition-all duration-300", focused ? "border-[#FF8C24]/60 shadow-[0_0_0_4px_rgba(255,140,36,0.08),0_10px_30px_-12px_rgba(255,140,36,0.45)]" : "border-white/[0.08] hover:border-white/[0.16]"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: cn("pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 transition-colors", focused ? "text-[#FF8C24]" : "text-[#B5B5B5]") }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				htmlFor: id,
				className: cn("pointer-events-none absolute left-12 origin-left transition-all duration-200", active ? "top-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B5B5B5]" : "top-1/2 -translate-y-1/2 text-[14px] text-[#B5B5B5]"),
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				id,
				type,
				value,
				onChange: (e) => onChange(e.target.value),
				onFocus: () => setFocused(true),
				onBlur: () => setFocused(false),
				autoComplete,
				className: "h-[64px] w-full rounded-2xl bg-transparent pl-12 pr-12 pt-5 pb-1 text-[15px] font-medium text-white outline-none placeholder:text-transparent"
			}),
			rightSlot && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute right-3 top-1/2 -translate-y-1/2",
				children: rightSlot
			})
		]
	});
}
function LoginPage() {
	const [role, setRole] = (0, import_react.useState)("admin");
	const [userId, setUserId] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [show, setShow] = (0, import_react.useState)(false);
	const [remember, setRemember] = (0, import_react.useState)(true);
	const { login } = useAuth();
	const navigate = useNavigate();
	const [loading, setLoading] = (0, import_react.useState)(false);
	const onSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		try {
			await login(role, userId.trim() || (role === "admin" ? "ADM-001" : "EMP-1001"), password);
			toast.success(`Access granted — welcome to the Control Center`);
			navigate({ to: role === "admin" ? "/admin" : "/employee" });
		} catch (err) {
			toast.error(err.message || "Invalid credentials");
		} finally {
			setLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-screen w-full overflow-hidden bg-[#050505] text-white",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
						autoPlay: true,
						loop: true,
						muted: true,
						playsInline: true,
						preload: "auto",
						poster: steel_plant_hero_default,
						className: "size-full object-cover",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("source", {
							src: hero_default,
							type: "video/mp4"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-black/50" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "relative z-10 flex items-center justify-between px-8 py-7 lg:px-14",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandMark, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "leading-tight",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-[13px] font-bold tracking-[0.22em] text-white",
							children: "VIZAG STEEL WORKS"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[11px] tracking-wide text-[#B5B5B5]",
							children: "Integrated Control Center"
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 grid min-h-[calc(100vh-110px)] grid-cols-1 items-center gap-10 px-8 pb-12 lg:grid-cols-[1fr_520px] lg:px-14",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-[#B5B5B5] backdrop-blur-md",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 rounded-full bg-[#FF8C24] shadow-[0_0_8px_rgba(255,140,36,0.9)]" }), "Enterprise Edition · v3.2"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "mt-7 font-display text-[2.75rem] font-bold leading-[1.02] tracking-tight text-white sm:text-[3.4rem]",
							children: [
								"Powering Steel.",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"Strengthening",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "bg-gradient-to-r from-[#FF8C24] to-[#FFB347] bg-clip-text text-transparent",
									children: "Tomorrow."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-6 h-px w-16 bg-gradient-to-r from-[#FF8C24] to-transparent" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 max-w-md text-[15px] leading-relaxed text-[#B5B5B5]",
							children: "Unified operations, real-time insights, and complete control across the plant — from blast furnace to finished coil."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto w-full max-w-[520px] animate-fade-up",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative overflow-hidden rounded-[32px] border border-white/[0.12] p-10 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.02)_inset]",
						style: {
							background: "rgba(15,15,15,0.82)",
							backdropFilter: "blur(40px) saturate(140%)"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute -right-24 -top-24 size-64 rounded-full bg-[#FF8C24]/10 blur-3xl" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-[30px] font-bold leading-tight tracking-tight text-white",
										children: "Enterprise Access Portal"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-[14px] leading-relaxed text-[#B5B5B5]",
										children: "Secure access to production systems, operational dashboards, and workforce management."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-7 grid grid-cols-2 rounded-2xl border border-white/[0.08] bg-black/40 p-1",
										children: ["admin", "employee"].map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setRole(r),
											className: cn("flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-[12px] font-semibold tracking-wide transition-all duration-300", role === r ? "bg-gradient-to-b from-white/[0.08] to-white/[0.02] text-white shadow-[0_4px_18px_-6px_rgba(255,140,36,0.5)] ring-1 ring-[#FF8C24]/40" : "text-[#B5B5B5] hover:text-white"),
											children: [r === "admin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "size-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "size-3.5" }), r === "admin" ? "Administrator" : "Employee"]
										}, r))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
										onSubmit,
										className: "mt-6 space-y-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FloatingField, {
												id: "uid",
												label: "Employee ID",
												icon: IdCard,
												value: userId,
												onChange: setUserId,
												autoComplete: "username"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FloatingField, {
												id: "pwd",
												label: "Password",
												type: show ? "text" : "password",
												icon: KeyRound,
												value: password,
												onChange: setPassword,
												autoComplete: "current-password",
												rightSlot: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setShow((s) => !s),
													className: "grid size-9 place-items-center rounded-lg text-[#B5B5B5] transition hover:bg-white/[0.06] hover:text-white",
													"aria-label": show ? "Hide password" : "Show password",
													children: show ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "size-4" })
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between pt-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "flex cursor-pointer items-center gap-2.5 text-[13px] text-[#B5B5B5]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
														checked: remember,
														onCheckedChange: (v) => setRemember(!!v),
														className: "size-4 border-white/20 data-[state=checked]:border-[#FF8C24] data-[state=checked]:bg-[#FF8C24]"
													}), "Remember me"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													className: "text-[13px] font-semibold text-[#FF8C24] transition hover:text-[#FFB347]",
													children: "Forgot password?"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												type: "submit",
												disabled: loading,
												className: "group relative mt-2 h-14 w-full overflow-hidden rounded-2xl border-0 bg-gradient-to-r from-[#FF8C24] via-[#FF9A36] to-[#FFB347] text-[15px] font-semibold tracking-tight text-black shadow-[0_18px_45px_-12px_rgba(255,140,36,0.65)] transition-all duration-300 hover:shadow-[0_22px_55px_-12px_rgba(255,140,36,0.85)] hover:brightness-110 disabled:opacity-60",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "relative flex items-center justify-center gap-2",
													children: [loading ? "Authenticating…" : "Access Control Center", !loading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4 transition-transform group-hover:translate-x-1" })]
												})]
											})
										]
									})
								]
							})
						]
					})
				})]
			})
		]
	});
}
//#endregion
export { LoginPage as component };
