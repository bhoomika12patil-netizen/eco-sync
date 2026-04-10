import { Battery, Leaf, Wifi } from "lucide-react";
import { motion } from "motion/react";
import { useLiveMetrics } from "../hooks/useLiveMetrics";
import type { LiveMetrics } from "../types/product";

// ─── Battery fill bar ─────────────────────────────────────────────────────────
function BatteryBar({ pct }: { pct: number }) {
  const color =
    pct > 70
      ? "bg-accent"
      : pct > 30
        ? "oklch(0.72 0.15 75)"
        : "bg-destructive";
  return (
    <div className="w-full h-1.5 rounded-full bg-muted/60 overflow-hidden mt-1">
      <div
        className={`h-full rounded-full transition-all duration-700 ${typeof color === "string" && color.startsWith("bg-") ? color : ""}`}
        style={{
          width: `${pct}%`,
          background:
            typeof color === "string" && !color.startsWith("bg-")
              ? color
              : undefined,
        }}
      />
    </div>
  );
}

// ─── Pulse dot ────────────────────────────────────────────────────────────────
function PulseDot({ active }: { active: boolean }) {
  return (
    <span className="relative flex h-2.5 w-2.5">
      {active && (
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60" />
      )}
      <span
        className={`relative inline-flex rounded-full h-2.5 w-2.5 ${active ? "bg-primary" : "bg-muted-foreground/40"}`}
      />
    </span>
  );
}

// ─── Metric Card ─────────────────────────────────────────────────────────────
type MetricVariant = "battery" | "wifi" | "carbon";

interface MetricCardProps {
  variant: MetricVariant;
  metrics: LiveMetrics;
  delay: number;
}

const CARD_CONFIG: Record<
  MetricVariant,
  { label: string; iconColor: string; iconBg: string; borderAccent: string }
> = {
  battery: {
    label: "Battery Level",
    iconColor: "text-metric-amber",
    iconBg: "bg-[oklch(0.72_0.15_75/0.15)]",
    borderAccent: "border-[oklch(0.72_0.15_75/0.3)]",
  },
  wifi: {
    label: "WiFi Connection",
    iconColor: "text-metric-teal",
    iconBg: "bg-primary/10",
    borderAccent: "border-primary/30",
  },
  carbon: {
    label: "Carbon Footprint",
    iconColor: "text-metric-green",
    iconBg: "bg-accent/10",
    borderAccent: "border-accent/30",
  },
};

function MetricCard({ variant, metrics, delay }: MetricCardProps) {
  const cfg = CARD_CONFIG[variant];

  const icon =
    variant === "battery" ? (
      <Battery className="w-5 h-5" />
    ) : variant === "wifi" ? (
      <Wifi className="w-5 h-5" />
    ) : (
      <Leaf className="w-5 h-5" />
    );

  const value =
    variant === "battery"
      ? `${metrics.battery}%`
      : variant === "wifi"
        ? metrics.wifiConnected
          ? "Connected"
          : "Offline"
        : metrics.carbonLevel;

  const valueColor =
    variant === "battery"
      ? "text-metric-amber"
      : variant === "wifi"
        ? "text-metric-teal"
        : "text-metric-green";

  return (
    <motion.div
      initial={{ opacity: 0, x: 48, y: 8 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ delay, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`bg-card/85 backdrop-blur-md border ${cfg.borderAccent} rounded-2xl px-4 py-3.5 w-64 shadow-elevated`}
      data-ocid={`metric-card-${variant}`}
    >
      <div className="flex items-center gap-3">
        {/* Icon */}
        <div
          className={`w-10 h-10 rounded-xl ${cfg.iconBg} ${cfg.iconColor} flex items-center justify-center shrink-0`}
        >
          {icon}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs text-muted-foreground font-body leading-none">
              {cfg.label}
            </p>
            {variant === "wifi" && <PulseDot active={metrics.wifiConnected} />}
            {variant === "carbon" && (
              <span className="text-[10px] font-body font-semibold px-1.5 py-0.5 rounded-full bg-accent/15 text-metric-green border border-accent/25">
                ECO
              </span>
            )}
          </div>
          <p className={`text-xl font-display font-bold mt-0.5 ${valueColor}`}>
            {value}
          </p>

          {variant === "battery" && <BatteryBar pct={metrics.battery} />}
        </div>

        {/* Battery icon fill indicator */}
        {variant === "battery" && (
          <div className="shrink-0 flex items-center">
            <Battery
              className={`w-6 h-6 ${metrics.battery > 70 ? "text-metric-green" : "text-metric-amber"}`}
            />
          </div>
        )}
      </div>
    </motion.div>
  );
}

// ─── Live Feed Panel ──────────────────────────────────────────────────────────
export function LiveFeedPanel() {
  const metrics = useLiveMetrics();

  return (
    <div className="flex flex-col gap-3" data-ocid="live-feed-panel">
      <MetricCard variant="battery" metrics={metrics} delay={0.4} />
      <MetricCard variant="wifi" metrics={metrics} delay={0.55} />
      <MetricCard variant="carbon" metrics={metrics} delay={0.7} />
    </div>
  );
}
