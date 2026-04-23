import type { PlayerCapStat } from "../../types/cricket";

interface CapTrackerCardProps {
  player: PlayerCapStat;
  capType: "orange" | "purple";
  index?: number;
}

export function CapTrackerCard({
  player,
  capType,
  index = 0,
}: CapTrackerCardProps) {
  const isOrange = capType === "orange";
  const rankColor =
    index === 0
      ? "bg-primary text-primary-foreground"
      : index === 1
        ? "bg-muted/80 text-muted-foreground"
        : index === 2
          ? "bg-secondary/20 text-secondary"
          : "bg-muted/30 text-muted-foreground";

  return (
    <div
      data-ocid={`cap_tracker.item.${index + 1}`}
      className="flex items-center gap-3 p-3 rounded-xl glass border border-border/10 card-hover"
    >
      {/* Rank */}
      <div
        className={`size-7 rounded-full flex items-center justify-center text-xs font-display font-black shrink-0 ${rankColor}`}
      >
        {player.rank}
      </div>

      {/* Player avatar */}
      <div className="size-9 rounded-full overflow-hidden bg-muted/40 border border-border/20 shrink-0">
        <img
          src={player.imageUrl}
          alt={player.playerName}
          className="w-full h-full object-cover"
          onError={(e) => {
            const el = e.target as HTMLImageElement;
            el.style.display = "none";
            const parent = el.parentElement;
            if (parent) {
              parent.textContent = player.playerName[0];
              parent.className +=
                " flex items-center justify-center font-display font-bold text-sm text-foreground";
            }
          }}
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-display font-bold text-foreground truncate">
          {player.playerName}
        </p>
        <p className="text-[10px] text-muted-foreground">
          {player.teamShortName} • {player.matches} matches
        </p>
      </div>

      {/* Stat */}
      <div className="text-right shrink-0">
        <p
          className={`text-base font-display font-black ${isOrange ? "text-primary" : "text-secondary"}`}
        >
          {player.stat}
        </p>
        <p className="text-[9px] text-muted-foreground uppercase tracking-wider">
          {isOrange ? "Runs" : "Wkts"}
        </p>
      </div>
    </div>
  );
}
