import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useSubmitAndAnalyze } from "@/hooks/useQueries";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import StatusIndicator from "@/components/StatusIndicator";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Github, Upload, CheckCircle2, BarChart3, Zap, Shield, Activity, LogIn, Lock } from "lucide-react";

type AnalysisStatus = "idle" | "pending" | "analyzing" | "complete" | "error";

const pipelineSteps = [
  {
    icon: Github,
    title: "Fetch GitHub Data",
    description: "Retrieve repositories, commits, and language statistics from GitHub.",
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    border: "border-cyan-400/20",
  },
  {
    icon: Zap,
    title: "Calculate Skill Index",
    description: "Score your profile across quality, activity, tech stack, and complexity.",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    border: "border-amber-400/20",
  },
  {
    icon: Shield,
    title: "Assign Grade",
    description: "Earn a grade from S (exceptional) to D (beginner) based on your score.",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    border: "border-emerald-400/20",
  },
  {
    icon: Activity,
    title: "Generate Report",
    description: "Create a detailed skill breakdown with charts and metrics.",
    color: "text-blue-300",
    bg: "bg-blue-400/10",
    border: "border-blue-400/20",
  },
];

function LoginPrompt() {
  const { login, loginStatus } = useInternetIdentity();
  const isLoggingIn = loginStatus === "logging-in";

  const handleLogin = async () => {
    try {
      await login();
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Page Header */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-2">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, oklch(0.78 0.18 200), oklch(0.68 0.20 230))" }}
          >
            <Upload className="w-5 h-5 text-background" />
          </div>
          <h1 className="font-display text-3xl font-extrabold text-foreground">Analyze Profile</h1>
        </div>
        <p className="text-muted-foreground ml-13">
          Enter a GitHub username to generate a Skill Index score and detailed report.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Login prompt card */}
        <div className="lg:col-span-2">
          <div className="card-elevated p-6 flex flex-col items-center text-center gap-5">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, oklch(0.78 0.18 200 / 0.15), oklch(0.68 0.20 230 / 0.15))", border: "1px solid oklch(0.78 0.18 200 / 0.3)" }}
            >
              <Lock className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2 className="font-bold text-foreground text-lg mb-1">Login Required</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                You need to log in with Internet Identity to submit and analyze a GitHub profile.
              </p>
            </div>
            <Button
              onClick={handleLogin}
              disabled={isLoggingIn}
              className="w-full border-0 text-background font-bold transition-all duration-200 hover:-translate-y-0.5 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              style={{
                background: isLoggingIn
                  ? undefined
                  : "linear-gradient(135deg, oklch(0.78 0.18 200), oklch(0.68 0.20 230))",
                boxShadow: isLoggingIn ? undefined : "0 0 20px rgba(0,212,255,0.3)",
              }}
            >
              {isLoggingIn ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-background/30 border-t-background rounded-full animate-spin" />
                  Logging in...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <LogIn className="w-4 h-4" />
                  Login with Internet Identity
                </span>
              )}
            </Button>
            <p className="text-xs text-muted-foreground">
              Internet Identity provides secure, privacy-preserving authentication.
            </p>
          </div>
        </div>

        {/* Pipeline Steps */}
        <div className="lg:col-span-3">
          <h2 className="font-bold text-foreground mb-4">Analysis Pipeline</h2>
          <div className="space-y-3">
            {pipelineSteps.map(({ icon: Icon, title, description, color, bg, border }, index) => (
              <div
                key={title}
                className="card-elevated p-4 flex items-start gap-4 opacity-60"
              >
                <div className="flex-shrink-0 flex flex-col items-center gap-1">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${bg} border ${border}`}>
                    <Icon className={`w-4.5 h-4.5 ${color}`} size={18} />
                  </div>
                  {index < pipelineSteps.length - 1 && (
                    <div className="w-px h-4 bg-border" />
                  )}
                </div>
                <div className="pt-1">
                  <p className={`font-bold text-sm ${color}`}>{title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SubmitProfile() {
  const [username, setUsername] = useState("");
  const [status, setStatus] = useState<AnalysisStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();
  const submitMutation = useSubmitAndAnalyze();
  const { identity } = useInternetIdentity();

  const isAuthenticated = !!identity;

  // Show login prompt for unauthenticated users
  if (!isAuthenticated) {
    return <LoginPrompt />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = username.trim();
    if (!trimmed) return;

    setStatus("pending");
    setErrorMessage("");

    try {
      setStatus("analyzing");
      await submitMutation.mutateAsync(trimmed);
      setStatus("complete");
      setTimeout(() => {
        navigate({ to: "/profile/$username", params: { username: trimmed } });
      }, 1200);
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Analysis failed. Please try again.");
    }
  };

  const isLoading = status === "pending" || status === "analyzing";

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Page Header */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-2">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, oklch(0.78 0.18 200), oklch(0.68 0.20 230))" }}
          >
            <Upload className="w-5 h-5 text-background" />
          </div>
          <h1 className="font-display text-3xl font-extrabold text-foreground">Analyze Profile</h1>
        </div>
        <p className="text-muted-foreground ml-13">
          Enter a GitHub username to generate a Skill Index score and detailed report.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Form */}
        <div className="lg:col-span-2">
          <div className="card-elevated p-6">
            <h2 className="font-bold text-foreground mb-1">GitHub Username</h2>
            <p className="text-xs text-muted-foreground mb-5">
              Enter the GitHub username you want to analyze.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <Github className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                <Input
                  type="text"
                  placeholder="e.g. torvalds"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  disabled={isLoading}
                  className="pl-9 bg-secondary border-border text-foreground placeholder:text-muted-foreground transition-all duration-200"
                />
              </div>

              <Button
                type="submit"
                disabled={isLoading || !username.trim()}
                className="w-full border-0 text-background font-bold transition-all duration-200 hover:-translate-y-0.5 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                style={{
                  background: isLoading || !username.trim()
                    ? undefined
                    : "linear-gradient(135deg, oklch(0.78 0.18 200), oklch(0.68 0.20 230))",
                  boxShadow: isLoading || !username.trim() ? undefined : "0 0 20px rgba(0,212,255,0.3)",
                }}
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-background/30 border-t-background rounded-full animate-spin" />
                    {status === "analyzing" ? "Analyzing..." : "Submitting..."}
                  </span>
                ) : status === "complete" ? (
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Analysis Complete
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <BarChart3 className="w-4 h-4" />
                    Analyze Profile
                  </span>
                )}
              </Button>
            </form>

            {/* Status */}
            {status !== "idle" && (
              <div className="mt-4">
                <StatusIndicator
                  status={status}
                  message={
                    status === "complete"
                      ? "Redirecting to your profile..."
                      : status === "error"
                      ? errorMessage
                      : undefined
                  }
                />
              </div>
            )}

            {/* Info */}
            <div className="mt-5 p-3 bg-secondary rounded-lg border border-border">
              <p className="text-xs text-muted-foreground leading-relaxed">
                <span className="font-semibold text-foreground">Note:</span> Each GitHub username can only be submitted once. Analysis typically takes a few seconds.
              </p>
            </div>
          </div>
        </div>

        {/* Pipeline Steps */}
        <div className="lg:col-span-3">
          <h2 className="font-bold text-foreground mb-4">Analysis Pipeline</h2>
          <div className="space-y-3">
            {pipelineSteps.map(({ icon: Icon, title, description, color, bg, border }, index) => (
              <div
                key={title}
                className={`card-elevated p-4 flex items-start gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-glow-cyan`}
              >
                <div className="flex-shrink-0 flex flex-col items-center gap-1">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${bg} border ${border}`}>
                    <Icon className={`w-4.5 h-4.5 ${color}`} size={18} />
                  </div>
                  {index < pipelineSteps.length - 1 && (
                    <div className="w-px h-4 bg-border" />
                  )}
                </div>
                <div className="pt-1">
                  <p className={`font-bold text-sm ${color}`}>{title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
