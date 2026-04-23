import { Clock, MapPin } from "lucide-react";
import type { Match } from "../../types/cricket";
import { LiveScoreBadge } from "./LiveScoreBadge";

const TEAM_COLORS: Record<string, string> = {
  MI: "text-[oklch(0.72_0.15_265)]",
  CSK: "text-[oklch(0.78_0.12_75)]",
  RCB: "text-[oklch(0.62_0.19_22)]",
  KKR: "text-[oklch(0.45_0.12_305)]",
  RR: "text-[oklch(0.68_0.18_38)]",
  SRH: "text-[oklch(0.68_0.18_38)]",
  DC: "text-[oklch(0.72_0.15_265)]",
  GT: "text-[oklch(0.78_0.12_180)]",
  PBKS: "text-[oklch(0.62_0.19_22)]",
  LSG: "text-[oklch(0.78_0.12_180)]",
};

interface MatchCardProps {
  match: Match;
  index?: number;
  onClick?: () => void;
}

export function MatchCard({ match, index = 0, onClick }: MatchCardProps) {
  const isLive = match.status === "live";
  const isCompleted = match.status === "completed";
  const t1Color = TEAM_COLORS[match.team1Short] ?? "text-foreground";
  const t2Color = TEAM_COLORS[match.team2Short] ?? "text-foreground";

  return (
    <article
      data-ocid={`match_card.item.${index + 1}`}
      onClick={onClick}
      onKeyDown={(e) => e.key === "Enter" && onClick?.()}
      role={onClick ? "button" : "article"}
      tabIndex={onClick ? 0 : undefined}
      className={`glass rounded-xl overflow-hidden card-hover border border-border/10 ${onClick ? "cursor-pointer" : ""}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-3 pb-2">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">
            IPL 2025 • Match {match.matchNumber ?? "–"}
          </span>
        </div>
        {isLive && <LiveScoreBadge size="sm" />}
        {isCompleted && (
          <span className="text-[10px] font-display font-bold text-muted-foreground uppercase tracking-wider bg-muted/40 px-2 py-0.5 rounded-full">
            Final
          </span>
        )}
        {match.status === "scheduled" && (
          <span className="text-[10px] font-display font-bold text-accent uppercase tracking-wider bg-accent/10 border border-accent/20 px-2 py-0.5 rounded-full">
            Upcoming
          </span>
        )}
      </div>

      {/* Teams */}
      <div className="px-4 pb-3">
        <div className="grid grid-cols-3 items-center gap-2">
          {/* Team 1 */}
          <div className="flex flex-col items-center gap-1">
            <div className="size-10 rounded-full glass border border-border/20 flex items-center justify-center">
              <span className={`text-sm font-display font-black ${t1Color}`}>
                {match.team1Short[0]}
              </span>
            </div>
            <span className={`text-base font-display font-black ${t1Color}`}>
              {match.team1Short}
            </span>
            {match.innings[0] && (
              <span className="text-xs font-mono text-foreground font-medium">
                {match.innings[0].runs}/{match.innings[0].wickets}
                <span className="text-muted-foreground text-[10px] ml-0.5">
                  ({match.innings[0].overs})
                </span>
              </span>
            )}
          </div>

          {/* VS / Score divider */}
          <div className="flex flex-col items-center gap-1">
            <span className="text-xs text-muted-foreground font-display font-bold">
              vs
            </span>
            {isLive && match.innings[1] && (
              <div className="text-center">
                <p className="text-[10px] text-primary font-mono">
                  {match.innings[1].runs}/{match.innings[1].wickets}
                </p>
                <p className="text-[9px] text-muted-foreground">
                  ({match.innings[1].overs} ov)
                </p>
              </div>
            )}
          </div>

          {/* Team 2 */}
          <div className="flex flex-col items-center gap-1">
            <div className="size-10 rounded-full glass border border-border/20 flex items-center justify-center">
              <span className={`text-sm font-display font-black ${t2Color}`}>
                {match.team2Short[0]}
              </span>
            </div>
            <span className={`text-base font-display font-black ${t2Color}`}>
              {match.team2Short}
            </span>
            {match.innings[1] && !isLive && (
              <span className="text-xs font-mono text-foreground font-medium">
                {match.innings[1].runs}/{match.innings[1].wickets}
                <span className="text-muted-foreground text-[10px] ml-0.5">
                  ({match.innings[1].overs})
                </span>
              </span>
            )}
          </div>
        </div>

        {/* Result / Live info */}
        {isCompleted && match.result && (
          <p className="mt-2 text-center text-[11px] text-muted-foreground font-body bg-muted/30 rounded-lg px-3 py-1.5">
            {match.result}
          </p>
        )}
        {isLive && match.currentBatters && (
          <p className="mt-2 text-center text-[11px] text-foreground/70 font-mono bg-primary/5 border border-primary/10 rounded-lg px-3 py-1.5">
            {match.currentBatters}
          </p>
        )}

        {/* Meta */}
        <div className="mt-3 flex items-center gap-3 text-[10px] text-muted-foreground">
          <span className="flex items-center gap-1 min-w-0">
            <MapPin size={10} />
            <span className="truncate">{match.venue.split(",")[0]}</span>
          </span>
          <span className="flex items-center gap-1 shrink-0">
            <Clock size={10} />
            {match.status === "scheduled" ? match.time : match.date}
          </span>
        </div>
      </div>
    </article>
  );
}
