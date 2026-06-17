import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface MetricItem {
  label: string;
  value: string | number;
}

interface MetricsCardProps {
  title: string;
  icon: LucideIcon;
  metrics: MetricItem[];
  accent?: "primary" | "success" | "warning" | "info";
  className?: string;
}

const accentConfig = {
  primary: {
    iconBg: "bg-cyan-400/15",
    iconColor: "text-cyan-400",
    valueColor: "text-cyan-400",
    hoverGlow: "hover:shadow-glow-cyan",
    borderHover: "hover:border-cyan-400/40",
  },
  success: {
    iconBg: "bg-emerald-400/15",
    iconColor: "text-emerald-400",
    valueColor: "text-emerald-400",
    hoverGlow: "hover:shadow-glow-emerald",
    borderHover: "hover:border-emerald-400/40",
  },
  warning: {
    iconBg: "bg-amber-400/15",
    iconColor: "text-amber-400",
    valueColor: "text-amber-400",
    hoverGlow: "hover:shadow-glow-amber",
    borderHover: "hover:border-amber-400/40",
  },
  info: {
    iconBg: "bg-blue-400/10",
    iconColor: "text-blue-300",
    valueColor: "text-blue-300",
    hoverGlow: "hover:shadow-glow-cyan",
    borderHover: "hover:border-blue-400/40",
  },
};

export default function MetricsCard({
  title,
  icon: Icon,
  metrics,
  accent = "primary",
  className,
}: MetricsCardProps) {
  const colors = accentConfig[accent];

  return (
    <div
      className={cn(
        "card-elevated p-5 transition-all duration-200 hover:-translate-y-1",
        colors.hoverGlow,
        colors.borderHover,
        className
      )}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className={cn("w-9 h-9 rounded-lg flex items-center justify-center", colors.iconBg)}>
          <Icon className={cn("w-4.5 h-4.5", colors.iconColor)} size={18} />
        </div>
        <h3 className="font-semibold text-sm text-foreground">{title}</h3>
      </div>

      <div className="space-y-3">
        {metrics.map((metric, i) => (
          <div key={i} className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">{metric.label}</span>
            <span className={cn("text-sm font-semibold font-mono", colors.valueColor)}>
              {metric.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
