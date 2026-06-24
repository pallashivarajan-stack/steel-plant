import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Props {
  label: string;
  value: ReactNode;
  delta?: string;
  icon?: ReactNode;
  trend?: "up" | "down" | "flat";
  accent?: "navy" | "orange" | "green" | "violet" | "sky";
}

const accentMap: Record<NonNullable<Props["accent"]>, string> = {
  navy: "from-[oklch(0.22_0.06_255)] to-[oklch(0.32_0.09_262)]",
  orange: "from-[oklch(0.78_0.17_55)] to-[oklch(0.66_0.18_38)]",
  green: "from-[oklch(0.68_0.16_152)] to-[oklch(0.55_0.14_160)]",
  violet: "from-[oklch(0.62_0.18_295)] to-[oklch(0.5_0.18_290)]",
  sky: "from-[oklch(0.7_0.14_220)] to-[oklch(0.55_0.14_230)]",
};

export function StatCard({ label, value, delta, icon, trend = "up", accent = "navy" }: Props) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border bg-card p-5 shadow-sm transition hover:shadow-luxe">
      <div className={cn("absolute -right-10 -top-10 size-32 rounded-full bg-gradient-to-br opacity-15 blur-2xl transition group-hover:opacity-30", accentMap[accent])} />
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</p>
          <p className="mt-2 font-display text-3xl font-bold tracking-tight">{value}</p>
        </div>
        {icon && (
          <div className={cn("grid size-11 place-items-center rounded-xl bg-gradient-to-br text-white shadow-md", accentMap[accent])}>
            {icon}
          </div>
        )}
      </div>
      {delta && (
        <p className={cn("mt-4 inline-flex items-center gap-1 text-xs font-semibold",
          trend === "up" ? "text-[oklch(0.55_0.14_152)]" : trend === "down" ? "text-destructive" : "text-muted-foreground")}>
          {trend === "up" ? "▲" : trend === "down" ? "▼" : "■"} {delta}
        </p>
      )}
    </div>
  );
}
