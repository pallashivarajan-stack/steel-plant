import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type UserRole = "admin" | "employee";
export interface AuthUser {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  department: string;
}

interface AuthCtx {
  user: AuthUser | null;
  theme: "light" | "dark";
  login: (role: UserRole, userId: string, password: string) => Promise<void>;
  logout: () => void;
  toggleTheme: () => void;
}

const Ctx = createContext<AuthCtx | null>(null);
const KEY = "nexora.auth";
const TOKEN_KEY = "nexora.token";
const THEME_KEY = "nexora.theme";

// ─── Client-side credentials ────────────────────────────────────────────────

const firstNames = [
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
  "Tara",
];
const lastNames = [
  "Sharma",
  "Verma",
  "Iyer",
  "Mehta",
  "Patel",
  "Kapoor",
  "Singh",
  "Khanna",
  "Reddy",
  "Nair",
];

interface UserEntry {
  password: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
}

const USERS: Record<string, UserEntry> = {};

USERS["ADM-001"] = {
  password: "admin@123",
  name: "Aarav Mehta",
  email: "aarav.mehta@nexora.io",
  role: "admin",
  department: "Plant Administration",
};

for (let i = 0; i < 25; i++) {
  const fn = firstNames[(i * 7 + 3) % firstNames.length];
  const ln = lastNames[(i * 11 + 1) % lastNames.length];
  const uid = `EMP-${1000 + i + 1}`;
  USERS[uid] = {
    password: "emp@123",
    name: `${fn} ${ln}`,
    email: `${fn.toLowerCase()}.${ln.toLowerCase()}@nexora.io`,
    role: "employee",
    department: `Dept-${(i % 8) + 1}`,
  };
}

// ─── Auth provider ──────────────────────────────────────────────────────────

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setUser(JSON.parse(raw));
      const t = (localStorage.getItem(THEME_KEY) as "light" | "dark" | null) ?? "light";
      setTheme(t);
      document.documentElement.classList.toggle("dark", t === "dark");
    } catch {
      /* noop */
    }
  }, []);

  const login = async (role: UserRole, userId: string, password: string) => {
    await new Promise((r) => setTimeout(r, 300));
    const entry = USERS[userId];
    if (!entry || entry.password !== password || entry.role !== role) {
      throw new Error("Invalid user ID or password");
    }
    const u: AuthUser = {
      id: userId,
      name: entry.name,
      role: entry.role,
      email: entry.email,
      department: entry.department,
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

  return (
    <Ctx.Provider value={{ user, theme, login, logout, toggleTheme }}>{children}</Ctx.Provider>
  );
}

export function useAuth() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAuth must be inside AuthProvider");
  return c;
}
