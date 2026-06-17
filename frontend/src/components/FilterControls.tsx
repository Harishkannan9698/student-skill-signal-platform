import { cn } from "@/lib/utils";

interface FilterControlsProps {
  activeGrade: string;
  onGradeChange: (grade: string) => void;
}

const grades = [
  { value: "ALL", label: "All" },
  { value: "S", label: "S" },
  { value: "A", label: "A" },
  { value: "B", label: "B" },
  { value: "C", label: "C" },
  { value: "D", label: "D" },
];

const gradeActiveStyles: Record<string, string> = {
  ALL: "bg-primary text-primary-foreground border-primary",
  S: "bg-amber-500 text-white border-amber-500",
  A: "bg-emerald-500 text-white border-emerald-500",
  B: "bg-blue-500 text-white border-blue-500",
  C: "bg-sky-500 text-white border-sky-500",
  D: "bg-orange-500 text-white border-orange-500",
};

export default function FilterControls({ activeGrade, onGradeChange }: FilterControlsProps) {
  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      <span className="text-xs font-medium text-muted-foreground mr-1">Grade:</span>
      {grades.map(({ value, label }) => {
        const isActive = activeGrade === value;
        return (
          <button
            key={value}
            onClick={() => onGradeChange(value)}
            className={cn(
              "px-3 py-1.5 rounded-md text-xs font-semibold border transition-all duration-150",
              isActive
                ? gradeActiveStyles[value]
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
