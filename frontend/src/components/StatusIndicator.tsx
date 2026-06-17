import { cn } from "@/lib/utils";
import { CheckCircle2, Clock, Loader2, AlertCircle, MinusCircle } from "lucide-react";

type Status = "idle" | "pending" | "analyzing" | "complete" | "error";

interface StatusIndicatorProps {
  status: Status;
  message?: string;
  className?: string;
}

const statusConfig: Record<
  Status,
  { icon: React.ElementType; label: string; bg: string; text: string; iconClass?: string }
> = {
  idle: {
    icon: MinusCircle,
    label: "Ready",
    bg: "bg-secondary",
    text: "text-muted-foreground",
  },
  pending: {
    icon: Clock,
    label: "Pending",
    bg: "bg-amber-100 dark:bg-amber-950/30",
    text: "text-amber-600 dark:text-amber-400",
  },
  analyzing: {
    icon: Loader2,
    label: "Analyzing",
    bg: "bg-blue-100 dark:bg-blue-950/30",
    text: "text-blue-600 dark:text-blue-400",
    iconClass: "animate-spin",
  },
  complete: {
    icon: CheckCircle2,
    label: "Complete",
    bg: "bg-emerald-100 dark:bg-emerald-950/30",
    text: "text-emerald-600 dark:text-emerald-400",
  },
  error: {
    icon: AlertCircle,
    label: "Error",
    bg: "bg-red-100 dark:bg-red-950/30",
    text: "text-red-600 dark:text-red-400",
  },
};

export default function StatusIndicator({ status, message, className }: StatusIndicatorProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium",
        config.bg,
        config.text,
        className
      )}
    >
      <Icon className={cn("w-3.5 h-3.5", config.iconClass)} />
      <span>{message ?? config.label}</span>
    </div>
  );
}
