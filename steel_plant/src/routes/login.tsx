import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Eye, EyeOff, Shield, UserRound, ArrowRight, IdCard, KeyRound } from "lucide-react";
import { useAuth, type UserRole } from "@/lib/auth";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import heroImg from "@/assets/steel-plant-hero.jpg";
import bgVideo from "@/assets/hero.mp4";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Vizag Steel Works — Enterprise Access Portal" },
      { name: "description", content: "Secure access to production systems, operational dashboards, and workforce management at Vizag Steel Works." },
    ],
  }),
  component: LoginPage,
});

function BrandMark({ className = "size-10" }: { className?: string }) {
  return (
    <div className={cn("relative grid place-items-center rounded-xl bg-[#0d0d0d] ring-1 ring-white/10", className)}>
      <svg viewBox="0 0 24 24" className="size-[58%]" fill="none">
        <path d="M3 20h18" stroke="#9a9a9a" strokeWidth="1.5" strokeLinecap="round"/>
        <rect x="4" y="11" width="3.5" height="9" rx="0.5" fill="#d6d6d6"/>
        <rect x="9" y="7" width="3.5" height="13" rx="0.5" fill="#d6d6d6"/>
        <rect x="14" y="13" width="3.5" height="7" rx="0.5" fill="#d6d6d6"/>
        <path d="M5.75 11V8M10.75 7V3.5M15.75 13V9" stroke="#FF8C24" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="5.75" cy="8" r="1" fill="#FF8C24"/>
        <circle cx="10.75" cy="3.5" r="1" fill="#FF8C24"/>
        <circle cx="15.75" cy="9" r="1" fill="#FF8C24"/>
      </svg>
    </div>
  );
}

function FloatingField({
  id, label, type = "text", value, onChange, icon: Icon, autoComplete, rightSlot,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  icon: React.ComponentType<{ className?: string }>;
  autoComplete?: string;
  rightSlot?: React.ReactNode;
}) {
  const [focused, setFocused] = useState(false);
  const active = focused || value.length > 0;
  return (
    <div
      className={cn(
        "group relative rounded-2xl border bg-white/[0.03] transition-all duration-300",
        focused
          ? "border-[#FF8C24]/60 shadow-[0_0_0_4px_rgba(255,140,36,0.08),0_10px_30px_-12px_rgba(255,140,36,0.45)]"
          : "border-white/[0.08] hover:border-white/[0.16]",
      )}
    >
      <Icon className={cn("pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 transition-colors", focused ? "text-[#FF8C24]" : "text-[#B5B5B5]")} />
      <label
        htmlFor={id}
        className={cn(
          "pointer-events-none absolute left-12 origin-left transition-all duration-200",
          active
            ? "top-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B5B5B5]"
            : "top-1/2 -translate-y-1/2 text-[14px] text-[#B5B5B5]",
        )}
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        autoComplete={autoComplete}
        className="h-[64px] w-full rounded-2xl bg-transparent pl-12 pr-12 pt-5 pb-1 text-[15px] font-medium text-white outline-none placeholder:text-transparent"
      />
      {rightSlot && <div className="absolute right-3 top-1/2 -translate-y-1/2">{rightSlot}</div>}
    </div>
  );
}

function LoginPage() {
  const [role, setRole] = useState<UserRole>("admin");
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const { login } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(role, userId.trim() || (role === "admin" ? "ADM-001" : "EMP-1001"), password);
      toast.success(`Access granted — welcome to the Control Center`);
      navigate({ to: role === "admin" ? "/admin" : "/employee" });
    } catch (err: any) {
      toast.error(err.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#050505] text-white">
      {/* Background video — full bleed, visible */}
      <div className="absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster={heroImg}
          className="size-full object-cover"
        >
          <source src={bgVideo} type="video/mp4" />
        </video>
        {/* Subtle left→right black gradient only */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-black/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />
      </div>

      {/* Top bar */}
      <header className="relative z-10 flex items-center justify-between px-8 py-7 lg:px-14">
        <div className="flex items-center gap-3">
          <BrandMark />
          <div className="leading-tight">
            <div className="font-display text-[13px] font-bold tracking-[0.22em] text-white">VIZAG STEEL WORKS</div>
            <div className="text-[11px] tracking-wide text-[#B5B5B5]">Integrated Control Center</div>
          </div>
        </div>
      </header>

      {/* Main split */}
      <div className="relative z-10 grid min-h-[calc(100vh-110px)] grid-cols-1 items-center gap-10 px-8 pb-12 lg:grid-cols-[1fr_520px] lg:px-14">
        {/* LEFT — tagline only, video remains hero */}
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-[#B5B5B5] backdrop-blur-md">
            <span className="size-1.5 rounded-full bg-[#FF8C24] shadow-[0_0_8px_rgba(255,140,36,0.9)]" />
            Enterprise Edition · v3.2
          </span>
          <h1 className="mt-7 font-display text-[2.75rem] font-bold leading-[1.02] tracking-tight text-white sm:text-[3.4rem]">
            Powering Steel.<br />
            Strengthening{" "}
            <span className="bg-gradient-to-r from-[#FF8C24] to-[#FFB347] bg-clip-text text-transparent">
              Tomorrow.
            </span>
          </h1>
          <div className="mt-6 h-px w-16 bg-gradient-to-r from-[#FF8C24] to-transparent" />
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-[#B5B5B5]">
            Unified operations, real-time insights, and complete control across the plant — from blast furnace to finished coil.
          </p>
        </div>

        {/* RIGHT — Premium glass login panel */}
        <div className="mx-auto w-full max-w-[520px] animate-fade-up">
          <div
            className="relative overflow-hidden rounded-[32px] border border-white/[0.12] p-10 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.02)_inset]"
            style={{
              background: "rgba(15,15,15,0.82)",
              backdropFilter: "blur(40px) saturate(140%)",
            }}
          >
            {/* Top inner highlight */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            {/* Soft orange glow corner */}
            <div className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full bg-[#FF8C24]/10 blur-3xl" />

            <div className="relative">
              <h2 className="font-display text-[30px] font-bold leading-tight tracking-tight text-white">
                Enterprise Access Portal
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#B5B5B5]">
                Secure access to production systems, operational dashboards, and workforce management.
              </p>

              {/* Role segmented */}
              <div className="mt-7 grid grid-cols-2 rounded-2xl border border-white/[0.08] bg-black/40 p-1">
                {(["admin", "employee"] as const).map(r => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={cn(
                      "flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-[12px] font-semibold tracking-wide transition-all duration-300",
                      role === r
                        ? "bg-gradient-to-b from-white/[0.08] to-white/[0.02] text-white shadow-[0_4px_18px_-6px_rgba(255,140,36,0.5)] ring-1 ring-[#FF8C24]/40"
                        : "text-[#B5B5B5] hover:text-white",
                    )}
                  >
                    {r === "admin" ? <Shield className="size-3.5" /> : <UserRound className="size-3.5" />}
                    {r === "admin" ? "Administrator" : "Employee"}
                  </button>
                ))}
              </div>

              <form onSubmit={onSubmit} className="mt-6 space-y-4">
                <FloatingField
                  id="uid"
                  label="Employee ID"
                  icon={IdCard}
                  value={userId}
                  onChange={setUserId}
                  autoComplete="username"
                />

                <FloatingField
                  id="pwd"
                  label="Password"
                  type={show ? "text" : "password"}
                  icon={KeyRound}
                  value={password}
                  onChange={setPassword}
                  autoComplete="current-password"
                  rightSlot={
                    <button
                      type="button"
                      onClick={() => setShow(s => !s)}
                      className="grid size-9 place-items-center rounded-lg text-[#B5B5B5] transition hover:bg-white/[0.06] hover:text-white"
                      aria-label={show ? "Hide password" : "Show password"}
                    >
                      {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                  }
                />

                <div className="flex items-center justify-between pt-1">
                  <label className="flex cursor-pointer items-center gap-2.5 text-[13px] text-[#B5B5B5]">
                    <Checkbox
                      checked={remember}
                      onCheckedChange={v => setRemember(!!v)}
                      className="size-4 border-white/20 data-[state=checked]:border-[#FF8C24] data-[state=checked]:bg-[#FF8C24]"
                    />
                    Remember me
                  </label>
                  <button type="button" className="text-[13px] font-semibold text-[#FF8C24] transition hover:text-[#FFB347]">
                    Forgot password?
                  </button>
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="group relative mt-2 h-14 w-full overflow-hidden rounded-2xl border-0 bg-gradient-to-r from-[#FF8C24] via-[#FF9A36] to-[#FFB347] text-[15px] font-semibold tracking-tight text-black shadow-[0_18px_45px_-12px_rgba(255,140,36,0.65)] transition-all duration-300 hover:shadow-[0_22px_55px_-12px_rgba(255,140,36,0.85)] hover:brightness-110 disabled:opacity-60"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  <span className="relative flex items-center justify-center gap-2">
                    {loading ? "Authenticating…" : "Access Control Center"}
                    {!loading && <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />}
                  </span>
                </Button>

              </form>
            </div>
          </div>
        </div>
      </div>


    </div>
  );
}
