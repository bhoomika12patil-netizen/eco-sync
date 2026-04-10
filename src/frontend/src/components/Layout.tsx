import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link, Outlet } from "@tanstack/react-router";
import { Leaf, LogIn, LogOut, Menu, Search, User, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { AuthModal } from "./AuthModal";

const NAV_LINKS = [
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Wearables", href: "#products" },
  { label: "Sustainability", href: "#sustainability" },
  { label: "Community", href: "#community" },
  { label: "Support", href: "#support" },
];

export function Layout() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const { user, isAuthenticated, isLoggingIn, login, logout } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-close auth modal after successful login
  useEffect(() => {
    if (isAuthenticated && authModalOpen) {
      setAuthModalOpen(false);
    }
  }, [isAuthenticated, authModalOpen]);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleLoginClick = () => {
    setAuthModalOpen(true);
  };

  const handleLoginTrigger = () => {
    login();
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header
        data-ocid="main-nav"
        className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
          scrolled
            ? "bg-card/95 backdrop-blur-md border-b border-border shadow-elevated"
            : "bg-transparent"
        }`}
      >
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 group"
            aria-label="Eco-Sync home"
          >
            <div className="w-8 h-8 rounded-lg gradient-bg-primary flex items-center justify-center shadow-glow-teal group-hover:shadow-glow-green transition-smooth">
              <Leaf className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-xl gradient-primary">
              Eco-Sync
            </span>
          </Link>

          {/* Desktop nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => handleNav(link.href)}
                className="px-3 py-2 text-sm font-body text-muted-foreground hover:text-foreground transition-colors duration-200 rounded-md hover:bg-muted/40"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Search"
              className="hidden sm:flex text-muted-foreground hover:text-foreground"
            >
              <Search className="w-4 h-4" />
            </Button>

            {/* Auth area */}
            {isAuthenticated && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    className="flex items-center gap-2 px-2 py-1 rounded-xl hover:bg-muted/40 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    aria-label="Account menu"
                    data-ocid="profile-dropdown-trigger"
                  >
                    <Avatar className="w-7 h-7">
                      <AvatarFallback className="bg-primary/20 text-primary text-xs font-bold">
                        {user.principal.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <span className="hidden sm:inline text-xs font-mono text-muted-foreground max-w-[90px] truncate">
                      {user.shortPrincipal}
                    </span>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="w-52 bg-card border-border"
                >
                  <div className="px-3 py-2">
                    <p className="text-xs text-muted-foreground font-body">
                      Signed in as
                    </p>
                    <p className="text-xs font-mono text-foreground truncate mt-0.5">
                      {user.shortPrincipal}
                    </p>
                  </div>
                  <DropdownMenuSeparator className="bg-border" />
                  <DropdownMenuItem asChild>
                    <button
                      type="button"
                      onClick={() =>
                        window.scrollTo({ top: 0, behavior: "smooth" })
                      }
                      className="w-full flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground cursor-pointer"
                      data-ocid="profile-menu-item"
                    >
                      <User className="w-4 h-4" />
                      Profile
                    </button>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-border" />
                  <DropdownMenuItem asChild>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 text-sm text-destructive hover:text-destructive cursor-pointer"
                      data-ocid="logout-btn"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                variant="outline"
                size="sm"
                onClick={handleLoginClick}
                className="hidden sm:flex items-center gap-1.5 text-sm border-primary/40 text-primary hover:bg-primary/10 hover:border-primary transition-all duration-200"
                data-ocid="login-header-btn"
              >
                <LogIn className="w-3.5 h-3.5" />
                Sign in
              </Button>
            )}

            {/* Mobile menu toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-muted-foreground"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-card/98 backdrop-blur-md border-b border-border px-4 pb-4 animate-slide-up">
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => handleNav(link.href)}
                className="block w-full text-left px-3 py-3 text-sm font-body text-muted-foreground hover:text-foreground border-b border-border/40 last:border-0 transition-colors duration-200"
              >
                {link.label}
              </button>
            ))}
            {/* Mobile sign in / profile */}
            {!isAuthenticated ? (
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  handleLoginClick();
                }}
                className="block w-full text-left px-3 py-3 text-sm font-body text-primary hover:text-primary/80 transition-colors duration-200 border-t border-border/40"
                data-ocid="login-mobile-btn"
              >
                Sign in
              </button>
            ) : (
              <button
                type="button"
                onClick={handleLogout}
                className="block w-full text-left px-3 py-3 text-sm font-body text-destructive hover:text-destructive/80 transition-colors duration-200 border-t border-border/40"
                data-ocid="logout-mobile-btn"
              >
                Logout
              </button>
            )}
          </div>
        )}
      </header>

      {/* Page content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-auto">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded gradient-bg-primary flex items-center justify-center">
              <Leaf className="w-3 h-3 text-primary-foreground" />
            </div>
            <span className="font-display font-semibold text-sm gradient-primary">
              Eco-Sync
            </span>
          </div>
          <p className="text-xs text-muted-foreground text-center">
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== "undefined" ? window.location.hostname : "",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-metric-teal hover:underline"
            >
              caffeine.ai
            </a>
          </p>
          <div className="flex gap-4 text-xs text-muted-foreground">
            <button
              type="button"
              onClick={() => window.alert("Privacy Policy coming soon")}
              className="hover:text-foreground transition-colors duration-200"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => window.alert("Terms of Service coming soon")}
              className="hover:text-foreground transition-colors duration-200"
            >
              Terms
            </button>
            <button
              type="button"
              onClick={() => window.alert("Contact us at support@eco-sync.app")}
              className="hover:text-foreground transition-colors duration-200"
            >
              Contact
            </button>
          </div>
        </div>
      </footer>

      {/* Auth modal */}
      <AuthModal
        open={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onLogin={handleLoginTrigger}
        isLoggingIn={isLoggingIn}
      />
    </div>
  );
}
