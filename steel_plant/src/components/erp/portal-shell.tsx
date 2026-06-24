import { Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { type ReactNode, useState } from "react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Bell, ChevronsLeft, LogOut, Menu, Moon, Search, Sun,
} from "lucide-react";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export interface NavItem { to: string; label: string; icon: ReactNode }

interface Props {
  brand: string;
  subtitle: string;
  items: NavItem[];
}

export function PortalShell({ brand, subtitle, items }: Props) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = useRouterState({ select: s => s.location.pathname });
  const { user, theme, toggleTheme, logout } = useAuth();
  const navigate = useNavigate();

  const onLogout = () => { logout(); navigate({ to: "/login" }); };

  return (
    <div className="flex min-h-screen w-full bg-background">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex flex-col gradient-navy text-sidebar-foreground transition-all duration-300",
          "border-r border-sidebar-border",
          collapsed ? "w-[78px]" : "w-[264px]",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        <div className="flex h-16 items-center gap-3 border-b border-sidebar-border px-5">
          <div className="grid size-9 shrink-0 place-items-center rounded-xl gradient-accent text-[oklch(0.16_0.04_255)] font-black shadow-md">N</div>
          {!collapsed && (
            <div className="min-w-0">
              <div className="truncate font-display text-base font-bold leading-tight">{brand}</div>
              <div className="truncate text-[11px] uppercase tracking-wider text-sidebar-foreground/60">{subtitle}</div>
            </div>
          )}
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {items.map(it => {
            const active = pathname === it.to || (it.to !== "/admin" && it.to !== "/employee" && pathname.startsWith(it.to));
            return (
              <Link
                key={it.to}
                to={it.to}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
                  active
                    ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-inner"
                    : "text-sidebar-foreground/75 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
                )}
              >
                <span className={cn("grid size-8 shrink-0 place-items-center rounded-lg transition",
                  active ? "bg-sidebar-primary text-sidebar-primary-foreground" : "bg-white/5 text-sidebar-foreground/80 group-hover:bg-white/10")}>
                  {it.icon}
                </span>
                {!collapsed && <span className="truncate">{it.label}</span>}
                {active && !collapsed && <span className="ml-auto size-1.5 rounded-full bg-sidebar-primary" />}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-sidebar-border p-3">
          <button
            onClick={() => setCollapsed(c => !c)}
            className="hidden w-full items-center justify-center gap-2 rounded-lg px-2 py-2 text-xs text-sidebar-foreground/70 hover:bg-white/5 lg:flex"
          >
            <ChevronsLeft className={cn("size-4 transition", collapsed && "rotate-180")} />
            {!collapsed && "Collapse"}
          </button>
        </div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Content */}
      <div className={cn("flex min-h-screen flex-1 flex-col transition-all duration-300",
        collapsed ? "lg:ml-[78px]" : "lg:ml-[264px]")}>
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b bg-background/80 px-4 backdrop-blur-xl sm:px-6">
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileOpen(true)}>
            <Menu className="size-5" />
          </Button>
          <div className="relative hidden flex-1 max-w-md md:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search employees, tasks, departments…" className="h-10 rounded-xl border-muted bg-secondary/50 pl-10" />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === "dark" ? <Sun className="size-5" /> : <Moon className="size-5" />}
            </Button>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="size-5" />
              <span className="absolute right-2 top-2 size-2 rounded-full bg-accent" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-3 rounded-xl border bg-card px-2 py-1.5 pr-3 text-left transition hover:shadow-sm">
                  <Avatar className="size-8"><AvatarImage src="https://i.pravatar.cc/64?img=12" /><AvatarFallback>U</AvatarFallback></Avatar>
                  <div className="hidden min-w-0 sm:block">
                    <div className="truncate text-sm font-semibold leading-tight">{user?.name}</div>
                    <div className="truncate text-[11px] uppercase tracking-wider text-muted-foreground">{user?.role}</div>
                  </div>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>{user?.email}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={onLogout}><LogOut className="mr-2 size-4" /> Sign out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export function PageHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="mb-6 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 sm:flex sm:flex-wrap sm:justify-between">
      <div className="min-w-0">
        <h1 className="truncate font-display text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
