import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-aqe3FyN-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Ctx = (0, import_react.createContext)(null);
var KEY = "nexora.auth";
var TOKEN_KEY = "nexora.token";
var THEME_KEY = "nexora.theme";
var firstNames = [
	"Aarav",
	"Vivaan",
	"Aditya",
	"Vihaan",
	"Arjun",
	"Sai",
	"Reyansh",
	"Krishna",
	"Ishaan",
	"Shaurya",
	"Atharv",
	"Advik",
	"Pranav",
	"Ananya",
	"Pari",
	"Diya",
	"Myra",
	"Sara",
	"Anika",
	"Navya",
	"Kiara",
	"Ira",
	"Riya",
	"Nisha",
	"Tara"
];
var lastNames = [
	"Sharma",
	"Verma",
	"Iyer",
	"Mehta",
	"Patel",
	"Kapoor",
	"Singh",
	"Khanna",
	"Reddy",
	"Nair"
];
var USERS = {};
USERS["ADM-001"] = {
	password: "admin@123",
	name: "Aarav Mehta",
	email: "aarav.mehta@nexora.io",
	role: "admin",
	department: "Plant Administration"
};
for (let i = 0; i < 25; i++) {
	const fn = firstNames[(i * 7 + 3) % firstNames.length];
	const ln = lastNames[(i * 11 + 1) % lastNames.length];
	const uid = `EMP-${1e3 + i + 1}`;
	USERS[uid] = {
		password: "emp@123",
		name: `${fn} ${ln}`,
		email: `${fn.toLowerCase()}.${ln.toLowerCase()}@nexora.io`,
		role: "employee",
		department: `Dept-${i % 8 + 1}`
	};
}
function AuthProvider({ children }) {
	const [user, setUser] = (0, import_react.useState)(null);
	const [theme, setTheme] = (0, import_react.useState)("light");
	(0, import_react.useEffect)(() => {
		try {
			const raw = localStorage.getItem(KEY);
			if (raw) setUser(JSON.parse(raw));
			const t = localStorage.getItem(THEME_KEY) ?? "light";
			setTheme(t);
			document.documentElement.classList.toggle("dark", t === "dark");
		} catch {}
	}, []);
	const login = async (role, userId, password) => {
		await new Promise((r) => setTimeout(r, 300));
		const entry = USERS[userId];
		if (!entry || entry.password !== password || entry.role !== role) throw new Error("Invalid user ID or password");
		const u = {
			id: userId,
			name: entry.name,
			role: entry.role,
			email: entry.email,
			department: entry.department
		};
		setUser(u);
		localStorage.setItem(KEY, JSON.stringify(u));
		localStorage.setItem(TOKEN_KEY, "mock-token");
	};
	const logout = () => {
		setUser(null);
		localStorage.removeItem(KEY);
		localStorage.removeItem(TOKEN_KEY);
	};
	const toggleTheme = () => {
		const next = theme === "light" ? "dark" : "light";
		setTheme(next);
		localStorage.setItem(THEME_KEY, next);
		document.documentElement.classList.toggle("dark", next === "dark");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ctx.Provider, {
		value: {
			user,
			theme,
			login,
			logout,
			toggleTheme
		},
		children
	});
}
function useAuth() {
	const c = (0, import_react.useContext)(Ctx);
	if (!c) throw new Error("useAuth must be inside AuthProvider");
	return c;
}
//#endregion
export { useAuth as n, AuthProvider as t };
