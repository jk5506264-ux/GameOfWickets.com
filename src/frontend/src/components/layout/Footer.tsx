import { Link } from "@tanstack/react-router";
import { SiInstagram, SiX, SiYoutube } from "react-icons/si";

const footerLinks = [
  { label: "Home", to: "/" },
  { label: "Live Scores", to: "/live-scores" },
  { label: "News", to: "/news" },
  { label: "Schedule", to: "/schedule" },
  { label: "Points Table", to: "/points-table" },
  { label: "Predictions", to: "/predictions" },
];

const socialLinks = [
  { icon: SiX, href: "#", label: "X (Twitter)" },
  { icon: SiInstagram, href: "#", label: "Instagram" },
  { icon: SiYoutube, href: "#", label: "YouTube" },
];

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.hostname)
      : "";

  return (
    <footer
      className="bg-card border-t border-border/20 mt-auto"
      data-ocid="footer"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="size-8 rounded-lg gradient-primary flex items-center justify-center">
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
              <span className="font-display font-black text-lg gradient-text">
                CricketPulse
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your ultimate destination for IPL 2025 live scores, breaking
              cricket news, match predictions, and expert fantasy tips.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <h3 className="text-xs font-display font-bold uppercase tracking-widest text-muted-foreground mb-4">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 gap-2">
              {footerLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    data-ocid={`footer.nav_link.${link.label.toLowerCase().replace(/\s+/g, "_")}`}
                    className="text-sm text-foreground/60 hover:text-primary transition-smooth"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-xs font-display font-bold uppercase tracking-widest text-muted-foreground mb-4">
              Follow Us
            </h3>
            <div className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="size-9 rounded-lg glass flex items-center justify-center text-foreground/60 hover:text-primary hover:border-primary/30 transition-smooth"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-4 leading-relaxed">
              Get live updates, expert analysis, and fantasy tips directly on
              your feed.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border/20 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            © {year} CricketPulse. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline transition-smooth"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
