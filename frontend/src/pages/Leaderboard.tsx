import { useState, useMemo } from "react";
import { useGetAllRankings, useGetGradeDistribution, useGetAverageScore, useGetTotalCount } from "@/hooks/useQueries";
import { SkillProfile } from "@/backend";
import LeaderboardRow from "@/components/LeaderboardRow";
import FilterControls from "@/components/FilterControls";
import SortControls from "@/components/SortControls";
import { Skeleton } from "@/components/ui/skeleton";
import { Trophy, Users, TrendingUp, BarChart3 } from "lucide-react";

type SortKey = "score" | "quality" | "activity" | "techStack" | "complexity";

const gradeOrder = ["S", "A", "B", "C", "D"];

export default function Leaderboard() {
  const [activeGrade, setActiveGrade] = useState("ALL");
  const [activeSort, setActiveSort] = useState<SortKey>("score");

  const { data: rankings, isLoading } = useGetAllRankings();
  const { data: gradeDist } = useGetGradeDistribution();
  const { data: avgScore } = useGetAverageScore();
  const { data: totalCount } = useGetTotalCount();

  const filteredAndSorted = useMemo(() => {
    if (!rankings) return [];

    let filtered = activeGrade === "ALL"
      ? rankings
      : rankings.filter((p) => p.grade === activeGrade);

    return [...filtered].sort((a, b) => {
      switch (activeSort) {
        case "score": return Number(b.score) - Number(a.score);
        case "quality": return Number(b.repositoryQuality.stars) - Number(a.repositoryQuality.stars);
        case "activity": return Number(b.commitActivity.totalCommits) - Number(a.commitActivity.totalCommits);
        case "techStack": return b.techStack.languages.length - a.techStack.languages.length;
        case "complexity": return Number(b.projectComplexity.size) - Number(a.projectComplexity.size);
        default: return 0;
      }
    });
  }, [rankings, activeGrade, activeSort]);

  const gradeDistData = gradeDist
    ? gradeOrder.map((grade, i) => ({ grade, count: Number(gradeDist[i]) }))
    : [];

  const gradeColors: Record<string, string> = {
    S: "bg-amber-500",
    A: "bg-emerald-500",
    B: "bg-blue-500",
    C: "bg-sky-500",
    D: "bg-orange-500",
  };

  const totalGraded = gradeDistData.reduce((sum, g) => sum + g.count, 0);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center">
            <Trophy className="w-4.5 h-4.5 text-white" size={18} />
          </div>
          <h1 className="font-display text-3xl font-bold text-foreground">Leaderboard</h1>
        </div>
        <p className="text-muted-foreground ml-12">
          Global rankings of analyzed developer profiles
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
        {[
          { label: "Total Profiles", value: totalCount !== undefined ? Number(totalCount) : "—", icon: Users, color: "text-primary", bg: "bg-primary/10" },
          { label: "Average Score", value: avgScore !== undefined ? Number(avgScore) : "—", icon: TrendingUp, color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-100 dark:bg-emerald-950/30" },
          { label: "S-Grade Earners", value: gradeDist ? Number(gradeDist[0]) : "—", icon: BarChart3, color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-100 dark:bg-amber-950/30" },
        ].map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="card-elevated p-4 flex items-center gap-3">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${bg} flex-shrink-0`}>
              <Icon className={`w-4 h-4 ${color}`} />
            </div>
            <div>
              <p className="text-xl font-display font-bold text-foreground">{value}</p>
              <p className="text-xs text-muted-foreground">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Grade Distribution */}
      {totalGraded > 0 && (
        <div className="card-elevated p-5 mb-8">
          <h2 className="text-sm font-semibold text-foreground mb-4">Grade Distribution</h2>
          <div className="flex gap-1 h-6 rounded-lg overflow-hidden mb-3">
            {gradeDistData.map(({ grade, count }) =>
              count > 0 ? (
                <div
                  key={grade}
                  className={`${gradeColors[grade]} transition-all`}
                  style={{ width: `${(count / totalGraded) * 100}%` }}
                  title={`${grade}: ${count}`}
                />
              ) : null
            )}
          </div>
          <div className="flex items-center gap-4 flex-wrap">
            {gradeDistData.map(({ grade, count }) => (
              <div key={grade} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <div className={`w-2.5 h-2.5 rounded-sm ${gradeColors[grade]}`} />
                <span className="font-medium text-foreground">{grade}</span>
                <span>{count}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <FilterControls activeGrade={activeGrade} onGradeChange={setActiveGrade} />
        <div className="sm:ml-auto">
          <SortControls activeSort={activeSort} onSortChange={setActiveSort} />
        </div>
      </div>

      {/* Rankings List */}
      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-20 w-full rounded-xl" />
          ))}
        </div>
      ) : filteredAndSorted.length === 0 ? (
        <div className="text-center py-20 card-elevated rounded-xl">
          <Trophy className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
          <p className="font-medium text-foreground mb-1">No profiles found</p>
          <p className="text-sm text-muted-foreground">
            {activeGrade !== "ALL" ? `No ${activeGrade}-grade profiles yet.` : "No profiles have been analyzed yet."}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredAndSorted.map((profile, index) => (
            <LeaderboardRow
              key={profile.username}
              profile={profile}
              rank={index + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}
