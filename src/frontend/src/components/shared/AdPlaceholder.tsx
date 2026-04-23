interface AdPlaceholderProps {
  type?: "banner" | "leaderboard" | "rectangle";
  label?: string;
  className?: string;
}

export function AdPlaceholder({
  type = "banner",
  label = "Advertisement",
  className = "",
}: AdPlaceholderProps) {
  const sizes = {
    banner: "h-16",
    leaderboard: "h-24",
    rectangle: "h-32",
  };

  return (
    <div
      data-ocid="ad_placeholder"
      className={`w-full ${sizes[type]} rounded-xl border border-dashed border-border/30 bg-muted/20 flex items-center justify-center ${className}`}
      aria-label={label}
    >
      <div className="text-center">
        <p className="text-[10px] font-mono text-muted-foreground/50 uppercase tracking-widest">
          {label}
        </p>
        <p className="text-[9px] text-muted-foreground/30 mt-0.5">
          Powered by CricketPulse
        </p>
      </div>
    </div>
  );
}
