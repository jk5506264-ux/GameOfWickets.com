import { Link, useRouterState } from "@tanstack/react-router";
import { Bell, Menu, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/live-scores", label: "Live Scores" },
  { to: "/news", label: "News" },
  { to: "/schedule", label: "Schedule" },
  { to: "/points-table", label: "Points Table" },
  { to: "/predictions", label: "Predictions" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const prevPathRef = useRef(currentPath);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  if (prevPathRef.current !== currentPath) {
    prevPathRef.current = currentPath;
    setMobileOpen(false);
  }

  return (
    <header
      data-ocid="header"
      className={`sticky top-0 z-50 transition-smooth ${
        scrolled ? "glass-elevated shadow-elevated" : "glass"
      } border-b border-border/20`}
    >
      {/* Live ticker bar */}
      <div className="bg-primary/10 border-b border-primary/20 overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-1.5">
          <span className="flex items-center gap-1.5 shrink-0">
            <span className="size-2 rounded-full bg-primary live-pulse" />
            <span className="text-primary text-[10px] font-display font-bold tracking-widest uppercase">
              Live
            </span>
          </span>
          <p className="text-[11px] text-foreground/70 font-mono truncate">
            RR vs MI • Match 48 • MI 168/4 (17.5 ov) | Target: 189 | W. Sundar
            32*(16), T. David 12*(6)
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between px-4 md:px-6 lg:px-8 h-14 max-w-7xl mx-auto">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 shrink-0"
          data-ocid="header.logo_link"
        >
          <div className="size-8 rounded-lg gradient-primary flex items-center justify-center shadow-accent">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="size-5 text-primary-foreground"
              stroke="currentColor"
              strokeWidth="2.5"
              role="img"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M8 12l2.5 2.5L16 9" />
            </svg>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display font-black text-lg text-foreground tracking-tight">
              Cricket
            </span>
            <span className="font-display font-black text-sm gradient-text tracking-tight -mt-0.5">
              Pulse
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav
          className="hidden lg:flex items-center gap-1"
          data-ocid="header.nav"
        >
          {NAV_LINKS.map((link) => {
            const isActive = currentPath === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                data-ocid={`header.nav_link.${link.label.toLowerCase().replace(/\s+/g, "_")}`}
                className={`px-3.5 py-2 text-sm font-body font-medium rounded-md transition-smooth relative ${
                  isActive
                    ? "text-primary bg-primary/10 nav-link-active"
                    : "text-foreground/60 hover:text-foreground hover:bg-muted/50"
                }`}
              >
                {link.label}
                {link.to === "/live-scores" && (
                  <span className="ml-1.5 inline-flex items-center">
                    <span className="size-1.5 rounded-full bg-primary live-pulse" />
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            data-ocid="header.search_button"
            aria-label="Search"
            className="size-9 flex items-center justify-center rounded-lg text-foreground/60 hover:text-foreground hover:bg-muted/50 transition-smooth"
          >
            <Search size={18} />
          </button>
          <button
            type="button"
            data-ocid="header.notifications_button"
            aria-label="Notifications"
            className="relative size-9 flex items-center justify-center rounded-lg text-foreground/60 hover:text-foreground hover:bg-muted/50 transition-smooth"
          >
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 size-2 bg-primary rounded-full" />
          </button>
          <button
            type="button"
            data-ocid="header.mobile_menu_button"
            aria-label="Toggle menu"
            className="lg:hidden size-9 flex items-center justify-center rounded-lg text-foreground/60 hover:text-foreground hover:bg-muted/50 transition-smooth"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            data-ocid="header.mobile_nav"
            className="lg:hidden border-t border-border/20 glass-elevated overflow-hidden"
          >
            <div className="px-4 py-3 flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = currentPath === link.to;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    data-ocid={`header.mobile_nav_link.${link.label.toLowerCase().replace(/\s+/g, "_")}`}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-body font-medium transition-smooth ${
                      isActive
                        ? "text-primary bg-primary/10"
                        : "text-foreground/60 hover:text-foreground hover:bg-muted/50"
                    }`}
                  >
                    {link.label}
                    {link.to === "/live-scores" && (
                      <span className="size-1.5 rounded-full bg-primary live-pulse" />
                    )}
                  </Link>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
