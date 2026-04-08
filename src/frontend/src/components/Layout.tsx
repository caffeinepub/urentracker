import { Button } from "@/components/ui/button";
import { Link, useLocation } from "@tanstack/react-router";
import { LogIn, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";

interface NavItem {
  to: string;
  label: string;
  requiresLeader?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { to: "/urenstaat", label: "Urenstaat" },
  { to: "/dashboard", label: "Dashboard", requiresLeader: true },
  { to: "/uitnodigen", label: "Uitnodigen", requiresLeader: true },
];

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { user, isProjectLeader, isAuthenticated, login, logout } = useAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const visibleNav = NAV_ITEMS.filter((item) => {
    if (item.requiresLeader && !isProjectLeader) return false;
    return true;
  });

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header
        className="bg-card border-b border-border shadow-xs sticky top-0 z-50"
        data-ocid="main-header"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16 gap-3">
            {/* Logo + App name */}
            <Link
              to="/"
              className="flex items-center gap-3 hover:opacity-90 transition-smooth"
              data-ocid="header-logo-link"
            >
              <img
                src="/assets/logo.png"
                alt="PMA Schilders Vriezenveen logo"
                className="h-10 w-auto object-contain"
                data-ocid="header-logo"
              />
              <div className="h-8 w-px bg-border" aria-hidden="true" />
              <span
                className="font-display font-bold text-lg tracking-tight text-foreground"
                data-ocid="header-app-name"
              >
                UrenTracker
              </span>
            </Link>

            {/* Desktop nav */}
            {isAuthenticated && (
              <nav
                className="hidden md:flex items-center gap-1 ml-6"
                aria-label="Hoofdnavigatie"
              >
                {visibleNav.map((item) => {
                  const active = location.pathname.startsWith(item.to);
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={[
                        "px-3 py-1.5 rounded-md text-sm font-medium transition-smooth",
                        active
                          ? "bg-primary text-primary-foreground"
                          : "text-foreground/70 hover:text-foreground hover:bg-muted",
                      ].join(" ")}
                      data-ocid={`nav-${item.to.replace("/", "")}`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            )}

            {/* Spacer */}
            <div className="flex-1" />

            {/* User info + auth */}
            <div className="hidden md:flex items-center gap-3">
              {isAuthenticated && user && (
                <div
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                  data-ocid="header-user-info"
                >
                  <span className="font-medium text-foreground">
                    {user.name}
                  </span>
                  <span className="text-xs bg-accent/20 text-accent-foreground px-2 py-0.5 rounded-full">
                    {user.role === "project_leader"
                      ? "Projectleider"
                      : "Werknemer"}
                  </span>
                </div>
              )}
              {isAuthenticated ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={logout}
                  className="gap-1.5"
                  data-ocid="header-logout"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Uitloggen
                </Button>
              ) : (
                <Button
                  size="sm"
                  onClick={login}
                  className="gap-1.5"
                  data-ocid="header-login"
                >
                  <LogIn className="h-3.5 w-3.5" />
                  Inloggen
                </Button>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              type="button"
              className="md:hidden p-2 rounded-md text-foreground/70 hover:text-foreground hover:bg-muted transition-smooth"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Menu openen"
              aria-expanded={mobileOpen}
              data-ocid="mobile-menu-toggle"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div
            className="md:hidden border-t border-border bg-card px-4 pb-4 pt-2"
            data-ocid="mobile-nav"
          >
            {isAuthenticated && (
              <>
                {visibleNav.map((item) => {
                  const active = location.pathname.startsWith(item.to);
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      className={[
                        "block px-3 py-2 rounded-md text-sm font-medium transition-smooth mb-1",
                        active
                          ? "bg-primary text-primary-foreground"
                          : "text-foreground/70 hover:text-foreground hover:bg-muted",
                      ].join(" ")}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <div className="h-px bg-border my-2" />
              </>
            )}
            {isAuthenticated && user && (
              <div className="px-3 py-1 text-sm text-muted-foreground mb-2">
                <span className="font-medium text-foreground">{user.name}</span>
              </div>
            )}
            {isAuthenticated ? (
              <button
                type="button"
                onClick={() => {
                  logout();
                  setMobileOpen(false);
                }}
                className="w-full text-left px-3 py-2 rounded-md text-sm text-foreground/70 hover:text-foreground hover:bg-muted transition-smooth"
                data-ocid="mobile-logout"
              >
                Uitloggen
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  login();
                  setMobileOpen(false);
                }}
                className="w-full text-left px-3 py-2 rounded-md text-sm font-medium bg-primary text-primary-foreground rounded-md"
                data-ocid="mobile-login"
              >
                Inloggen
              </button>
            )}
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="flex-1 bg-background" data-ocid="main-content">
        {children}
      </main>

      {/* Footer */}
      <footer
        className="bg-card border-t border-border py-4 px-4"
        data-ocid="main-footer"
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>
            © {new Date().getFullYear()} PMA Schilders Vriezenveen. Alle rechten
            voorbehouden.
          </span>
          <span>
            Gebouwd met{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground transition-smooth"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}
