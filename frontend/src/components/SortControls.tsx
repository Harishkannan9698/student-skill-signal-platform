import { cn } from "@/lib/utils";
import { ArrowUpDown } from "lucide-react";

type SortKey = "score" | "quality" | "activity" | "techStack" | "complexity";

interface SortControlsProps {
  activeSort: SortKey;
  onSortChange: (sort: SortKey) => void;
}

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "score", label: "Skill Index" },
  { value: "quality", label: "Quality" },
  { value: "activity", label: "Activity" },
  { value: "techStack", label: "Tech Stack" },
  { value: "complexity", label: "Complexity" },
];

export default function SortControls({ activeSort, onSortChange }: SortControlsProps) {
  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      <span className="text-xs font-medium text-muted-foreground mr-1 flex items-center gap-1">
        <ArrowUpDown className="w-3 h-3" />
        Sort:
      </span>
      {sortOptions.map(({ value, label }) => {
        const isActive = activeSort === value;
        return (
          <button
            key={value}
            onClick={() => onSortChange(value)}
            className={cn(
              "px-3 py-1.5 rounded-md text-xs font-medium border transition-all duration-150",
              isActive
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
            )}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
