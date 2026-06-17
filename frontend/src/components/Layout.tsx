import { Link, Outlet, useLocation, useNavigate } from "@tanstack/react-router";
import { BarChart3, Github, Trophy, Upload, User, LogIn, LogOut, Loader2 } from "lucide-react";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import { useMyProfiles } from "@/hooks/useQueries";
import { useQueryClient } from "@tanstack/react-query";

function truncatePrincipal(principal: string): string {
  if (principal.length <= 12) return principal;
  return `${principal.slice(0, 5)}...${principal.slice(-3)}`;
}

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const queryClient = useQueryClient();
  const isAuthenticated = !!identity;
  const isLoggingIn = loginStatus === "logging-in";

  const { data: myProfiles } = useMyProfiles();

  const navLinks = [
    { to: "/submit", label: "Analyze Profile", icon: Upload },
    { to: "/leaderboard", label: "Leaderboard", icon: Trophy },
  ];

  const handleLogin = async () => {
    try {
      await login();
    } catch (error: any) {
      if (error?.message === "User is already authenticated") {
        await clear();
        setTimeout(() => login(), 300);
      }
    }
  };

  const handleLogout = async () => {
    await clear();
    queryClient.clear();
    navigate({ to: "/" });
  };

  const myProfileLink =
    myProfiles && myProfiles.length > 0
      ? `/profile/${myProfiles[0]}`
      : "/submit";

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header — frosted glass with glowing bottom border */}
      <header
        className="sticky top-0 z-50 border-b border-primary/20"
        style={{
          background: "rgba(9, 9, 20, 0.75)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          boxShadow: "0 1px 0 rgba(0,212,255,0.18), 0 4px 24px rgba(0,0,0,0.6)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 group-hover:shadow-glow-cyan"
                style={{ background: "linear-gradient(135deg, oklch(0.78 0.18 200), oklch(0.68 0.20 230))" }}
              >
                <BarChart3 className="w-4 h-4 text-background" />
              </div>
              <img
                src="/assets/generated/student-skill-signal-logo.dim_400x80.png"
                alt="Student Skill Signal"
                className="h-7 w-auto hidden sm:block opacity-90 group-hover:opacity-100 transition-opacity"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                  const fallback = document.getElementById("logo-text-fallback");
                  if (fallback) fallback.style.display = "block";
                }}
              />
              <span
                id="logo-text-fallback"
                className="hidden font-display font-bold text-lg text-foreground group-hover:text-primary transition-colors"
              >
                Student Skill Signal
              </span>
              <span className="sm:hidden font-display font-bold text-base text-foreground">
                SSS
              </span>
            </Link>

            {/* Navigation + Auth */}
            <div className="flex items-center gap-1">
              <nav className="flex items-center gap-1">
                {navLinks.map(({ to, label, icon: Icon }) => {
                  const isActive = location.pathname === to;
                  return (
                    <Link
                      key={to}
                      to={to}
                      className={`relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 nav-link-underline ${
                        isActive
                          ? "text-primary bg-primary/10 nav-link-active"
                          : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? "text-primary" : ""}`} />
                      <span className="hidden sm:inline">{label}</span>
                    </Link>
                  );
                })}

                {/* My Profile — only when authenticated */}
                {isAuthenticated && (
                  <Link
                    to={myProfileLink}
                    className={`relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 nav-link-underline ${
                      location.pathname.startsWith("/profile")
                        ? "text-primary bg-primary/10 nav-link-active"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    }`}
                  >
                    <User className={`w-4 h-4 ${location.pathname.startsWith("/profile") ? "text-primary" : ""}`} />
                    <span className="hidden sm:inline">My Profile</span>
                  </Link>
                )}
              </nav>

              {/* Auth divider */}
              <div className="w-px h-6 bg-border mx-2 hidden sm:block" />

              {/* Auth button */}
              {isAuthenticated ? (
                <div className="flex items-center gap-2">
                  {/* Principal badge */}
                  <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-mono text-primary">
                      {truncatePrincipal(identity.getPrincipal().toString())}
                    </span>
                  </div>
                  {/* Logout button */}
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary transition-all duration-150"
                    title="Logout"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="hidden sm:inline">Logout</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleLogin}
                  disabled={isLoggingIn}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold text-background transition-all duration-150 hover:-translate-y-0.5 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
                  style={{
                    background: "linear-gradient(135deg, oklch(0.78 0.18 200), oklch(0.68 0.20 230))",
                    boxShadow: "0 0 16px rgba(0,212,255,0.25)",
                  }}
                >
                  {isLoggingIn ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span className="hidden sm:inline">Logging in...</span>
                    </>
                  ) : (
                    <>
                      <LogIn className="w-4 h-4" />
                      <span className="hidden sm:inline">Login</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div
                className="w-7 h-7 rounded-md flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, oklch(0.78 0.18 200), oklch(0.68 0.20 230))" }}
              >
                <BarChart3 className="w-3.5 h-3.5 text-background" />
              </div>
              <div>
                <p className="font-display font-bold text-sm text-foreground">Student Skill Signal</p>
                <p className="text-xs text-muted-foreground">Developer skill analytics platform</p>
              </div>
            </div>

            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <Link to="/submit" className="hover:text-primary transition-colors nav-link-underline">Analyze</Link>
              <Link to="/leaderboard" className="hover:text-primary transition-colors nav-link-underline">Leaderboard</Link>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors flex items-center gap-1 nav-link-underline"
              >
                <Github className="w-3.5 h-3.5" />
                GitHub
              </a>
            </div>

            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} · Built with{" "}
              <span className="text-destructive">♥</span>{" "}
              using{" "}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "student-skill-signal")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-medium"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
