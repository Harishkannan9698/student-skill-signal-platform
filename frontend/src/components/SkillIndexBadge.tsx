import { cn } from "@/lib/utils";

interface SkillIndexBadgeProps {
  score: number;
  grade: string;
  size?: "sm" | "md" | "lg";
}

const gradeConfig: Record<string, {
  bg: string;
  text: string;
  border: string;
  glow: string;
  label: string;
  pulse: boolean;
}> = {
  S: {
    bg: "bg-amber-400/15",
    text: "text-amber-400",
    border: "border-amber-400/60",
    glow: "shadow-glow-amber",
    label: "Exceptional",
    pulse: true,
  },
  A: {
    bg: "bg-emerald-400/15",
    text: "text-emerald-400",
    border: "border-emerald-400/60",
    glow: "shadow-glow-emerald",
    label: "Advanced",
    pulse: false,
  },
  B: {
    bg: "bg-cyan-400/15",
    text: "text-cyan-400",
    border: "border-cyan-400/60",
    glow: "shadow-glow-cyan",
    label: "Proficient",
    pulse: false,
  },
  C: {
    bg: "bg-blue-400/10",
    text: "text-blue-300",
    border: "border-blue-400/40",
    glow: "",
    label: "Developing",
    pulse: false,
  },
  D: {
    bg: "bg-orange-400/10",
    text: "text-orange-400",
    border: "border-orange-400/40",
    glow: "",
    label: "Beginner",
    pulse: false,
  },
};

const sizeConfig = {
  sm: { outer: "w-12 h-12", grade: "text-base", score: "text-[9px]" },
  md: { outer: "w-16 h-16", grade: "text-xl", score: "text-[10px]" },
  lg: { outer: "w-24 h-24", grade: "text-4xl", score: "text-xs" },
};

export default function SkillIndexBadge({ score, grade, size = "md" }: SkillIndexBadgeProps) {
  const config = gradeConfig[grade] ?? gradeConfig["D"];
  const sizes = sizeConfig[size];

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div
        className={cn(
          "rounded-full border-2 flex flex-col items-center justify-center transition-all duration-300",
          sizes.outer,
          config.bg,
          config.border,
          config.glow,
          config.pulse && "animate-glow-pulse",
        )}
      >
        <span className={cn("font-display font-bold leading-none", sizes.grade, config.text)}>
          {grade}
        </span>
        {size !== "sm" && (
          <span className={cn("font-mono leading-none mt-0.5 text-muted-foreground", sizes.score)}>
            {score}
          </span>
        )}
      </div>
      {size === "lg" && (
        <span className={cn("text-xs font-semibold tracking-wide uppercase", config.text)}>
          {config.label}
        </span>
      )}
    </div>
  );
}
