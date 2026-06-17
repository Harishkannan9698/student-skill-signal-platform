import { Link } from "@tanstack/react-router";
import { useGetTopRankings, useGetTotalCount, useGetAverageScore, useGetGradeDistribution } from "@/hooks/useQueries";
import { BarChart3, Github, Trophy, Upload, Users, TrendingUp, Star, ArrowRight, Zap, Shield, Activity } from "lucide-react";
import LeaderboardRow from "@/components/LeaderboardRow";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { data: topProfiles, isLoading: loadingTop } = useGetTopRankings(3);
  const { data: totalCount } = useGetTotalCount();
  const { data: avgScore } = useGetAverageScore();
  const { data: gradeDist } = useGetGradeDistribution();

  const stats = [
    {
      label: "Profiles Analyzed",
      value: totalCount !== undefined ? Number(totalCount).toLocaleString() : "—",
      icon: Users,
      color: "text-cyan-400",
      bg: "bg-cyan-400/10",
      glow: "hover:shadow-glow-cyan",
    },
    {
      label: "Average Skill Score",
      value: avgScore !== undefined ? Number(avgScore) : "—",
      icon: TrendingUp,
      color: "text-emerald-400",
      bg: "bg-emerald-400/10",
      glow: "hover:shadow-glow-emerald",
    },
    {
      label: "Top Grade (S) Earners",
      value: gradeDist ? Number(gradeDist[0]) : "—",
      icon: Star,
      color: "text-amber-400",
      bg: "bg-amber-400/10",
      glow: "hover:shadow-glow-amber",
    },
  ];

  const features = [
    {
      icon: Github,
      title: "GitHub Analysis",
      description: "Deep analysis of your GitHub repositories, commit history, and language usage.",
      color: "text-cyan-400",
      bg: "bg-cyan-400/10",
      border: "hover:border-cyan-400/40",
      glow: "hover:shadow-glow-cyan",
    },
    {
      icon: Zap,
      title: "Instant Scoring",
      description: "Get your Skill Index score in seconds with our automated analysis pipeline.",
      color: "text-amber-400",
      bg: "bg-amber-400/10",
      border: "hover:border-amber-400/40",
      glow: "hover:shadow-glow-amber",
    },
    {
      icon: Shield,
      title: "Grade Certification",
      description: "Earn a grade from S to D that reflects your true developer skill level.",
      color: "text-emerald-400",
      bg: "bg-emerald-400/10",
      border: "hover:border-emerald-400/40",
      glow: "hover:shadow-glow-emerald",
    },
    {
      icon: Activity,
      title: "Skill Breakdown",
      description: "Detailed breakdown across quality, activity, tech stack, and complexity.",
      color: "text-blue-300",
      bg: "bg-blue-400/10",
      border: "hover:border-blue-400/40",
      glow: "hover:shadow-glow-cyan",
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 px-4 sm:px-6 lg:px-8">
        {/* Animated gradient background */}
        <div
          className="absolute inset-0 animate-gradient-shift"
          style={{
            background: "linear-gradient(135deg, oklch(0.09 0.015 255) 0%, oklch(0.12 0.04 220) 40%, oklch(0.10 0.03 180) 70%, oklch(0.09 0.015 255) 100%)",
            backgroundSize: "300% 300%",
          }}
        />
        {/* Grid overlay */}
        <div className="absolute inset-0 hero-grid opacity-60" />
        {/* Radial glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 80% 50% at 50% 0%, oklch(0.78 0.18 200 / 0.12) 0%, transparent 70%)",
          }}
        />

        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/10 text-primary rounded-full text-xs font-semibold mb-6 border border-primary/30 animate-fade-in">
            <BarChart3 className="w-3.5 h-3.5" />
            Developer Skill Analytics
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold text-foreground mb-6 leading-tight animate-fade-in">
            Student{" "}
            <span className="text-gradient">Skill Signal</span>
          </h1>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in">
            Discover where you stand as a developer. Analyze your GitHub profile, earn a Skill Index score, and see how you rank among peers.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in">
            <Link
              to="/submit"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-background rounded-xl font-bold text-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-glow-cyan-lg active:scale-95"
              style={{
                background: "linear-gradient(135deg, oklch(0.78 0.18 200), oklch(0.68 0.20 230))",
                boxShadow: "0 0 24px rgba(0,212,255,0.4)",
              }}
            >
              <Upload className="w-4 h-4" />
              Analyze My Profile
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/leaderboard"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-card text-foreground border border-border rounded-xl font-bold text-sm hover:bg-secondary hover:border-primary/40 hover:text-primary transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
            >
              <Trophy className="w-4 h-4" />
              View Leaderboard
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Row */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-y border-border bg-card/50">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {stats.map(({ label, value, icon: Icon, color, bg, glow }) => (
              <div
                key={label}
                className={`flex items-center gap-4 p-5 rounded-xl bg-card border border-border transition-all duration-200 hover:-translate-y-1 ${glow} hover:border-primary/30 cursor-default`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${bg} flex-shrink-0`}>
                  <Icon className={`w-6 h-6 ${color}`} />
                </div>
                <div>
                  <p className={`text-3xl font-display font-extrabold ${color}`}>{value}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-display text-4xl font-extrabold text-foreground mb-3">
              How It Works
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Our analysis pipeline evaluates four key dimensions of your developer profile.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map(({ icon: Icon, title, description, color, bg, border, glow }) => (
              <div
                key={title}
                className={`card-elevated p-5 transition-all duration-200 hover:-translate-y-1.5 ${glow} ${border}`}
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${bg} mb-4`}>
                  <Icon className={`w-5 h-5 ${color}`} />
                </div>
                <h3 className={`font-bold text-sm mb-2 ${color}`}>{title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Performers */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/20 border-t border-border">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-display text-3xl font-extrabold text-foreground">Top Performers</h2>
              <p className="text-sm text-muted-foreground mt-1">The highest-ranked developers on the platform</p>
            </div>
            <Link
              to="/leaderboard"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-cyan-400 transition-colors nav-link-underline"
            >
              View all
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {loadingTop ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-20 w-full rounded-xl" />
              ))}
            </div>
          ) : topProfiles && topProfiles.length > 0 ? (
            <div className="space-y-3">
              {topProfiles.map((profile, index) => (
                <LeaderboardRow key={profile.username} profile={profile} rank={index + 1} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 card-elevated rounded-xl">
              <BarChart3 className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
              <p className="font-bold text-foreground mb-1">No profiles yet</p>
              <p className="text-sm text-muted-foreground mb-4">Be the first to analyze your GitHub profile.</p>
              <Link
                to="/submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-background rounded-lg text-sm font-bold transition-all duration-200 hover:shadow-glow-cyan active:scale-95"
                style={{
                  background: "linear-gradient(135deg, oklch(0.78 0.18 200), oklch(0.68 0.20 230))",
                }}
              >
                <Upload className="w-4 h-4" />
                Get Started
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
