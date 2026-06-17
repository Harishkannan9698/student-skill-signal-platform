import { useParams } from "@tanstack/react-router";
import { useGetProfileFromRankings, useReanalyzeProfile } from "@/hooks/useQueries";
import SkillIndexBadge from "@/components/SkillIndexBadge";
import RadarChartComponent from "@/components/RadarChartComponent";
import TechStackChart from "@/components/TechStackChart";
import CommitActivityChart from "@/components/CommitActivityChart";
import MetricsCard from "@/components/MetricsCard";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Github,
  RefreshCw,
  Star,
  GitCommit,
  Code2,
  Layers,
  BarChart3,
  ExternalLink,
} from "lucide-react";

export default function ProfileDetail() {
  const { username } = useParams({ from: "/profile/$username" });
  const { data: profile, isLoading, error } = useGetProfileFromRankings(username);
  const reanalyzeMutation = useReanalyzeProfile();

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <Skeleton className="h-10 w-64" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Skeleton className="h-64 rounded-xl" />
          <Skeleton className="h-64 rounded-xl lg:col-span-2" />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-36 rounded-xl" />)}
        </div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
        <h2 className="font-display text-2xl font-bold text-foreground mb-2">Profile Not Found</h2>
        <p className="text-muted-foreground mb-6">
          No analysis found for <span className="font-mono font-medium">{username}</span>.
        </p>
        <Button variant="outline" onClick={() => window.history.back()}>
          Go Back
        </Button>
      </div>
    );
  }

  const score = Number(profile.score);
  const stars = Number(profile.repositoryQuality.stars);
  const commits = Number(profile.commitActivity.totalCommits);
  const langCount = profile.techStack.languages.length;
  const size = Number(profile.projectComplexity.size);

  // Normalize sub-scores to 0-100
  const qualityScore = Math.min(100, stars * 5);
  const activityScore = Math.min(100, commits * 10);
  const techScore = Math.min(100, langCount * 25);
  const complexityScore = Math.min(100, (size / 1024) * 50);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Profile Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-8">
        <img
          src={`https://github.com/${username}.png?size=80`}
          alt={username}
          className="w-16 h-16 rounded-2xl border border-border shadow-card object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${username}&background=6366f1&color=fff&size=80`;
          }}
        />
        <div className="flex-1">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="font-display text-3xl font-bold text-foreground">{username}</h1>
            <a
              href={`https://github.com/${username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors border border-border rounded-lg px-2.5 py-1"
            >
              <Github className="w-3.5 h-3.5" />
              GitHub
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Developer profile analysis · {profile.techStack.languages.join(", ")}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <SkillIndexBadge score={score} grade={profile.grade} size="lg" />
          <Button
            variant="outline"
            size="sm"
            onClick={() => reanalyzeMutation.mutate(username)}
            disabled={reanalyzeMutation.isPending}
            className="flex items-center gap-2"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${reanalyzeMutation.isPending ? "animate-spin" : ""}`} />
            {reanalyzeMutation.isPending ? "Re-analyzing..." : "Re-analyze"}
          </Button>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Radar Chart */}
        <div className="card-elevated p-5">
          <h2 className="font-semibold text-sm text-foreground mb-4">Skill Dimensions</h2>
          <RadarChartComponent
            quality={qualityScore}
            activity={activityScore}
            techStack={techScore}
            complexity={complexityScore}
          />
        </div>

        {/* Tech Stack */}
        <div className="card-elevated p-5">
          <h2 className="font-semibold text-sm text-foreground mb-4">Tech Stack</h2>
          <TechStackChart languages={profile.techStack.languages} />
        </div>
      </div>

      {/* Commit Activity */}
      <div className="card-elevated p-5 mb-6">
        <h2 className="font-semibold text-sm text-foreground mb-4">Commit Activity (Last 12 Weeks)</h2>
        <CommitActivityChart totalCommits={commits} />
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <MetricsCard
          title="Repository Quality"
          icon={Star}
          accent="warning"
          metrics={[
            { label: "Stars", value: stars },
            { label: "Score", value: `${qualityScore}/100` },
          ]}
        />
        <MetricsCard
          title="Commit Activity"
          icon={GitCommit}
          accent="success"
          metrics={[
            { label: "Total Commits", value: commits },
            { label: "Score", value: `${activityScore}/100` },
          ]}
        />
        <MetricsCard
          title="Tech Stack"
          icon={Code2}
          accent="primary"
          metrics={[
            { label: "Languages", value: langCount },
            { label: "Score", value: `${techScore}/100` },
          ]}
        />
        <MetricsCard
          title="Complexity"
          icon={Layers}
          accent="info"
          metrics={[
            { label: "Repo Size", value: `${size} KB` },
            { label: "Score", value: `${Math.round(complexityScore)}/100` },
          ]}
        />
      </div>

      {/* Score Breakdown */}
      <div className="card-elevated p-5">
        <h2 className="font-semibold text-sm text-foreground mb-5">Score Breakdown</h2>
        <div className="space-y-4">
          {[
            { label: "Repository Quality", value: qualityScore, color: "bg-amber-500" },
            { label: "Commit Activity", value: activityScore, color: "bg-emerald-500" },
            { label: "Tech Stack Diversity", value: techScore, color: "bg-blue-500" },
            { label: "Project Complexity", value: complexityScore, color: "bg-sky-500" },
          ].map(({ label, value, color }) => (
            <div key={label}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-medium text-foreground">{label}</span>
                <span className="text-xs font-mono font-semibold text-muted-foreground">
                  {Math.round(value)}/100
                </span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className={`h-full ${color} rounded-full transition-all duration-700`}
                  style={{ width: `${Math.min(100, value)}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 pt-4 border-t border-border flex items-center justify-between">
          <span className="text-sm font-semibold text-foreground">Overall Skill Index</span>
          <span className="text-2xl font-display font-bold text-primary">{score}</span>
        </div>
      </div>
    </div>
  );
}
