import { Link } from "@tanstack/react-router";
import { SkillProfile } from "@/backend";
import SkillIndexBadge from "./SkillIndexBadge";
import { Star, GitCommit } from "lucide-react";

interface LeaderboardRowProps {
  profile: SkillProfile;
  rank: number;
}

const rankStyles: Record<number, { bg: string; border: string; rankText: string }> = {
  1: {
    bg: "bg-amber-400/8",
    border: "border-amber-400/40",
    rankText: "text-amber-400",
  },
  2: {
    bg: "bg-slate-400/8",
    border: "border-slate-400/30",
    rankText: "text-slate-400",
  },
  3: {
    bg: "bg-orange-400/8",
    border: "border-orange-400/35",
    rankText: "text-orange-400",
  },
};

export default function LeaderboardRow({ profile, rank }: LeaderboardRowProps) {
  const rankStyle = rankStyles[rank] ?? {
    bg: "bg-card",
    border: "border-border",
    rankText: "text-muted-foreground",
  };

  const avatarUrl = `https://github.com/${profile.username}.png?size=48`;

  return (
    <Link
      to="/profile/$username"
      params={{ username: profile.username }}
      className={`flex items-center gap-4 p-4 rounded-xl border ${rankStyle.border} ${rankStyle.bg} transition-all duration-200 group hover:-translate-y-1 hover:shadow-glow-cyan hover:border-cyan-400/40`}
    >
      {/* Rank */}
      <div className={`w-8 text-center font-display font-bold text-lg ${rankStyle.rankText} flex-shrink-0`}>
        {rank <= 3 ? (
          <span>{rank === 1 ? "🥇" : rank === 2 ? "🥈" : "🥉"}</span>
        ) : (
          <span className="text-sm text-muted-foreground font-mono">#{rank}</span>
        )}
      </div>

      {/* Avatar */}
      <img
        src={avatarUrl}
        alt={profile.username}
        className="w-10 h-10 rounded-full border border-border object-cover flex-shrink-0 group-hover:border-primary/50 transition-colors duration-200"
        onError={(e) => {
          (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${profile.username}&background=0d9488&color=fff&size=48`;
        }}
      />

      {/* Username & Languages */}
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors truncate">
          {profile.username}
        </p>
        <div className="flex items-center gap-1.5 mt-1 flex-wrap">
          {profile.techStack.languages.slice(0, 3).map((lang) => (
            <span
              key={lang}
              className="px-2 py-0.5 bg-primary/10 text-primary rounded text-xs font-medium border border-primary/20"
            >
              {lang}
            </span>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="hidden sm:flex items-center gap-4 text-xs text-muted-foreground flex-shrink-0">
        <div className="flex items-center gap-1 group-hover:text-amber-400 transition-colors">
          <Star className="w-3.5 h-3.5" />
          <span className="font-mono">{Number(profile.repositoryQuality.stars)}</span>
        </div>
        <div className="flex items-center gap-1 group-hover:text-cyan-400 transition-colors">
          <GitCommit className="w-3.5 h-3.5" />
          <span className="font-mono">{Number(profile.commitActivity.totalCommits)}</span>
        </div>
      </div>

      {/* Badge */}
      <div className="flex-shrink-0">
        <SkillIndexBadge
          score={Number(profile.score)}
          grade={profile.grade}
          size="sm"
        />
      </div>
    </Link>
  );
}
