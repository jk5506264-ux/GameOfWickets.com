interface LiveScoreBadgeProps {
  size?: "sm" | "md";
}

export function LiveScoreBadge({ size = "md" }: LiveScoreBadgeProps) {
  return (
    <span
      data-ocid="live_score_badge"
      className={`inline-flex items-center gap-1.5 bg-primary/15 border border-primary/30 text-primary font-display font-bold rounded-full ${
        size === "sm" ? "px-2 py-0.5 text-[9px]" : "px-2.5 py-1 text-[10px]"
      } uppercase tracking-widest`}
    >
      <span
        className={`rounded-full bg-primary live-pulse ${size === "sm" ? "size-1.5" : "size-2"}`}
      />
      Live
    </span>
  );
}
