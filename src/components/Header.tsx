import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, Moon, SunMedium, User, X } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/hooks/useTheme";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const links = [
  { to: "/networking", label: "Networking" },
  { to: "/jobs", label: "Jobs" },
  { to: "/events", label: "Events" },
  { to: "/education", label: "Education" },
  { to: "/matrimony", label: "Matrimony" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const { user, loading, signOut } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    toast.success("Signed out");
    navigate({ to: "/" });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/86 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center gap-4 px-4 py-3 lg:px-8">
        <Logo />

        <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition hover:bg-secondary hover:text-foreground"
              activeProps={{ className: "rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-foreground shadow-soft" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground shadow-soft transition hover:border-primary/25 hover:text-primary"
          >
            {isDark ? <SunMedium className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            {isDark ? "Light" : "Dark"}
          </button>

          {!loading && user ? (
            <>
              <Button asChild variant="ghost" size="sm" className="h-11 rounded-full px-4">
                <Link to="/profile">
                  <User className="h-4 w-4" />
                  Profile
                </Link>
              </Button>
              <Button variant="outline" size="sm" className="h-11 rounded-full px-5" onClick={handleSignOut}>
                Sign Out
              </Button>
            </>
          ) : (
            <>
              <Button asChild variant="ghost" size="sm" className="h-11 rounded-full px-4">
                <Link to="/auth">Sign In</Link>
              </Button>
              <Button asChild size="sm" className="h-11 rounded-full bg-gradient-gold px-5 text-gold-foreground hover:opacity-90">
                <Link to="/auth">Become a Member</Link>
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-soft lg:hidden"
          onClick={() => setOpen((current) => !current)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div className={cn("border-t border-border/50 bg-background px-4 pb-4 lg:hidden", open ? "block" : "hidden")}>
        <div className="mx-auto flex max-w-7xl flex-col gap-2 pt-4">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-card text-sm font-medium text-foreground shadow-soft"
          >
            {isDark ? <SunMedium className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            Switch to {isDark ? "light" : "dark"} mode
          </button>

          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-sm font-medium text-foreground transition hover:bg-secondary"
            >
              {link.label}
            </Link>
          ))}

          <div className="grid grid-cols-2 gap-2 pt-2">
            {!loading && user ? (
              <>
                <Button asChild variant="outline" className="h-11 rounded-xl">
                  <Link to="/profile" onClick={() => setOpen(false)}>
                    Profile
                  </Link>
                </Button>
                <Button className="h-11 rounded-xl" onClick={handleSignOut}>
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <Button asChild variant="outline" className="h-11 rounded-xl">
                  <Link to="/auth" onClick={() => setOpen(false)}>
                    Sign In
                  </Link>
                </Button>
                <Button asChild className="h-11 rounded-xl bg-gradient-gold text-gold-foreground hover:opacity-90">
                  <Link to="/auth" onClick={() => setOpen(false)}>
                    Join
                  </Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
