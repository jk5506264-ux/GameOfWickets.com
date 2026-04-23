import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar, Clock, Filter, MapPin, Trophy } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { LiveScoreBadge } from "../components/shared/LiveScoreBadge";
import { MatchCardSkeleton } from "../components/shared/LoadingSkeleton";
import { useMatches } from "../hooks/useCricket";
import type { Match, MatchStatus } from "../types/cricket";

// ─── Team color map ──────────────────────────────────────────────────────────
const TEAM_COLORS: Record<string, { text: string; bg: string; dot: string }> = {
  MI: {
    text: "text-[oklch(0.72_0.15_265)]",
    bg: "bg-[oklch(0.72_0.15_265/0.12)]",
    dot: "bg-[oklch(0.72_0.15_265)]",
  },
  CSK: {
    text: "text-[oklch(0.78_0.12_75)]",
    bg: "bg-[oklch(0.78_0.12_75/0.12)]",
    dot: "bg-[oklch(0.78_0.12_75)]",
  },
  RCB: {
    text: "text-[oklch(0.62_0.19_22)]",
    bg: "bg-[oklch(0.62_0.19_22/0.12)]",
    dot: "bg-[oklch(0.62_0.19_22)]",
  },
  KKR: {
    text: "text-[oklch(0.65_0.12_305)]",
    bg: "bg-[oklch(0.65_0.12_305/0.12)]",
    dot: "bg-[oklch(0.65_0.12_305)]",
  },
  RR: {
    text: "text-[oklch(0.72_0.18_20)]",
    bg: "bg-[oklch(0.72_0.18_20/0.12)]",
    dot: "bg-[oklch(0.72_0.18_20)]",
  },
  SRH: {
    text: "text-primary",
    bg: "bg-primary/10",
    dot: "bg-primary",
  },
  DC: {
    text: "text-[oklch(0.72_0.15_265)]",
    bg: "bg-[oklch(0.72_0.15_265/0.12)]",
    dot: "bg-[oklch(0.72_0.15_265)]",
  },
  GT: {
    text: "text-[oklch(0.75_0.12_180)]",
    bg: "bg-[oklch(0.75_0.12_180/0.12)]",
    dot: "bg-[oklch(0.75_0.12_180)]",
  },
  PBKS: {
    text: "text-[oklch(0.62_0.19_22)]",
    bg: "bg-[oklch(0.62_0.19_22/0.12)]",
    dot: "bg-[oklch(0.62_0.19_22)]",
  },
  LSG: {
    text: "text-[oklch(0.72_0.15_155)]",
    bg: "bg-[oklch(0.72_0.15_155/0.12)]",
    dot: "bg-[oklch(0.72_0.15_155)]",
  },
};

const ALL_TEAMS = [
  "MI",
  "CSK",
  "RCB",
  "KKR",
  "RR",
  "SRH",
  "DC",
  "GT",
  "PBKS",
  "LSG",
];

// ─── Extended sample matches for a full schedule view ────────────────────────
const EXTENDED_MATCHES: Match[] = [
  {
    id: "m_e1",
    team1: "Sunrisers Hyderabad",
    team2: "Gujarat Titans",
    team1Short: "SRH",
    team2Short: "GT",
    date: "2025-04-19",
    time: "3:30 PM IST",
    venue: "Rajiv Gandhi Intl. Stadium, Hyderabad",
    status: "completed",
    matchNumber: 44,
    innings: [
      { team: "SRH", runs: 222, wickets: 4, overs: "20.0" },
      { team: "GT", runs: 201, wickets: 8, overs: "20.0" },
    ],
    result: "SRH won by 21 runs",
  },
  {
    id: "m_e2",
    team1: "Lucknow Super Giants",
    team2: "Punjab Kings",
    team1Short: "LSG",
    team2Short: "PBKS",
    date: "2025-04-19",
    time: "7:30 PM IST",
    venue: "BRSABV Ekana Stadium, Lucknow",
    status: "completed",
    matchNumber: 45,
    innings: [
      { team: "PBKS", runs: 189, wickets: 5, overs: "20.0" },
      { team: "LSG", runs: 164, wickets: 10, overs: "18.3" },
    ],
    result: "PBKS won by 25 runs",
  },
  {
    id: "m_e3",
    team1: "Delhi Capitals",
    team2: "Kolkata Knight Riders",
    team1Short: "DC",
    team2Short: "KKR",
    date: "2025-04-20",
    time: "3:30 PM IST",
    venue: "Arun Jaitley Stadium, Delhi",
    status: "completed",
    matchNumber: 46,
    innings: [
      { team: "KKR", runs: 196, wickets: 7, overs: "20.0" },
      { team: "DC", runs: 197, wickets: 4, overs: "19.2" },
    ],
    result: "DC won by 6 wickets",
  },
  {
    id: "m_e4",
    team1: "Chennai Super Kings",
    team2: "Delhi Capitals",
    team1Short: "CSK",
    team2Short: "DC",
    date: "2025-04-22",
    time: "7:30 PM IST",
    venue: "MA Chidambaram Stadium, Chennai",
    status: "completed",
    matchNumber: 47,
    innings: [
      { team: "DC", runs: 174, wickets: 7, overs: "20.0" },
      { team: "CSK", runs: 175, wickets: 3, overs: "18.4" },
    ],
    result: "CSK won by 7 wickets",
  },
  {
    id: "m1",
    team1: "Rajasthan Royals",
    team2: "Mumbai Indians",
    team1Short: "RR",
    team2Short: "MI",
    date: "2025-04-23",
    time: "7:30 PM IST",
    venue: "Sawai Mansingh Stadium, Jaipur",
    status: "live",
    matchNumber: 48,
    tossInfo: "MI won the toss and chose to bowl",
    innings: [
      { team: "RR", runs: 188, wickets: 6, overs: "20.0" },
      { team: "MI", runs: 168, wickets: 4, overs: "17.5" },
    ],
    currentBatters: "W. Sundar 32* (16), T. David 12* (6)",
    currentBowler: "Y. Chahal",
  },
  {
    id: "m2",
    team1: "Royal Challengers Bengaluru",
    team2: "Kolkata Knight Riders",
    team1Short: "RCB",
    team2Short: "KKR",
    date: "2025-04-23",
    time: "3:30 PM IST",
    venue: "M. Chinnaswamy Stadium, Bengaluru",
    status: "scheduled",
    matchNumber: 49,
    innings: [],
  },
  {
    id: "m4",
    team1: "Punjab Kings",
    team2: "Sunrisers Hyderabad",
    team1Short: "PBKS",
    team2Short: "SRH",
    date: "2025-04-24",
    time: "7:30 PM IST",
    venue: "Mullanpur Stadium, Chandigarh",
    status: "scheduled",
    matchNumber: 50,
    innings: [],
  },
  {
    id: "m5",
    team1: "Gujarat Titans",
    team2: "Lucknow Super Giants",
    team1Short: "GT",
    team2Short: "LSG",
    date: "2025-04-24",
    time: "3:30 PM IST",
    venue: "Narendra Modi Stadium, Ahmedabad",
    status: "scheduled",
    matchNumber: 51,
    innings: [],
  },
  {
    id: "m_e5",
    team1: "Mumbai Indians",
    team2: "Chennai Super Kings",
    team1Short: "MI",
    team2Short: "CSK",
    date: "2025-04-26",
    time: "7:30 PM IST",
    venue: "Wankhede Stadium, Mumbai",
    status: "scheduled",
    matchNumber: 52,
    innings: [],
  },
  {
    id: "m_e6",
    team1: "Rajasthan Royals",
    team2: "Delhi Capitals",
    team1Short: "RR",
    team2Short: "DC",
    date: "2025-04-27",
    time: "3:30 PM IST",
    venue: "Sawai Mansingh Stadium, Jaipur",
    status: "scheduled",
    matchNumber: 53,
    innings: [],
  },
  {
    id: "m_e7",
    team1: "Kolkata Knight Riders",
    team2: "Sunrisers Hyderabad",
    team1Short: "KKR",
    team2Short: "SRH",
    date: "2025-04-27",
    time: "7:30 PM IST",
    venue: "Eden Gardens, Kolkata",
    status: "scheduled",
    matchNumber: 54,
    innings: [],
  },
  {
    id: "m_e8",
    team1: "Royal Challengers Bengaluru",
    team2: "Punjab Kings",
    team1Short: "RCB",
    team2Short: "PBKS",
    date: "2025-04-29",
    time: "7:30 PM IST",
    venue: "M. Chinnaswamy Stadium, Bengaluru",
    status: "scheduled",
    matchNumber: 55,
    innings: [],
  },
  {
    id: "m_e9",
    team1: "Gujarat Titans",
    team2: "Mumbai Indians",
    team1Short: "GT",
    team2Short: "MI",
    date: "2025-04-30",
    time: "7:30 PM IST",
    venue: "Narendra Modi Stadium, Ahmedabad",
    status: "scheduled",
    matchNumber: 56,
    innings: [],
  },
  {
    id: "m_e10",
    team1: "Lucknow Super Giants",
    team2: "Chennai Super Kings",
    team1Short: "LSG",
    team2Short: "CSK",
    date: "2025-04-30",
    time: "3:30 PM IST",
    venue: "BRSABV Ekana Stadium, Lucknow",
    status: "scheduled",
    matchNumber: 57,
    innings: [],
  },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────
function formatDateHeader(dateStr: string): string {
  const date = new Date(`${dateStr}T00:00:00`);
  return date.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function groupByDate(matches: Match[]): Map<string, Match[]> {
  const map = new Map<string, Match[]>();
  for (const match of matches) {
    const list = map.get(match.date) ?? [];
    list.push(match);
    map.set(match.date, list);
  }
  return map;
}

// ─── Mini Schedule Match Card ─────────────────────────────────────────────────
function ScheduleMatchCard({
  match,
  index,
}: {
  match: Match;
  index: number;
}) {
  const t1 = TEAM_COLORS[match.team1Short] ?? {
    text: "text-foreground",
    bg: "bg-muted/20",
    dot: "bg-muted-foreground",
  };
  const t2 = TEAM_COLORS[match.team2Short] ?? {
    text: "text-foreground",
    bg: "bg-muted/20",
    dot: "bg-muted-foreground",
  };
  const isLive = match.status === "live";
  const isCompleted = match.status === "completed";

  return (
    <motion.article
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.25, delay: index * 0.05 }}
      data-ocid={`schedule.match_card.item.${index + 1}`}
      className={`glass rounded-xl border overflow-hidden card-hover ${isLive ? "border-primary/30 shadow-[0_0_16px_oklch(0.68_0.18_38/0.15)]" : "border-border/15"}`}
    >
      {/* Top accent line for live */}
      {isLive && <div className="h-0.5 w-full gradient-primary" />}

      <div className="p-4">
        {/* Match meta row */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">
            Match {match.matchNumber ?? "–"}
          </span>
          {isLive && <LiveScoreBadge size="sm" />}
          {isCompleted && (
            <span className="text-[10px] font-display font-bold text-muted-foreground bg-muted/40 px-2 py-0.5 rounded-full">
              Final
            </span>
          )}
          {match.status === "scheduled" && (
            <span className="text-[10px] font-display font-bold text-accent bg-accent/10 border border-accent/20 px-2 py-0.5 rounded-full">
              {match.time}
            </span>
          )}
        </div>

        {/* Teams row */}
        <div className="flex items-center gap-3">
          {/* Team 1 */}
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <div
              className={`size-9 rounded-full ${t1.bg} border border-border/20 flex items-center justify-center shrink-0`}
            >
              <span className={`text-xs font-display font-black ${t1.text}`}>
                {match.team1Short[0]}
              </span>
            </div>
            <div className="min-w-0">
              <p
                className={`text-sm font-display font-black ${t1.text} leading-tight`}
              >
                {match.team1Short}
              </p>
              {match.innings[0] && (
                <p className="text-xs font-mono text-foreground/80">
                  {match.innings[0].runs}/{match.innings[0].wickets}
                  <span className="text-muted-foreground text-[10px] ml-0.5">
                    ({match.innings[0].overs})
                  </span>
                </p>
              )}
              {!match.innings[0] && (
                <p className="text-[10px] text-muted-foreground truncate max-w-[90px]">
                  {match.team1.split(" ").slice(-1)[0]}
                </p>
              )}
            </div>
          </div>

          {/* Center */}
          <div className="flex flex-col items-center shrink-0 gap-0.5">
            <span className="text-[11px] text-muted-foreground font-display font-bold">
              vs
            </span>
            {isLive && match.innings[1] && (
              <div className="text-center bg-primary/8 border border-primary/20 rounded-lg px-2 py-0.5">
                <p className="text-[10px] text-primary font-mono font-medium">
                  {match.innings[1].runs}/{match.innings[1].wickets}
                </p>
                <p className="text-[9px] text-muted-foreground">
                  {match.innings[1].overs} ov
                </p>
              </div>
            )}
          </div>

          {/* Team 2 */}
          <div className="flex items-center gap-2 flex-1 min-w-0 justify-end">
            <div className="min-w-0 text-right">
              <p
                className={`text-sm font-display font-black ${t2.text} leading-tight`}
              >
                {match.team2Short}
              </p>
              {match.innings[1] && !isLive && (
                <p className="text-xs font-mono text-foreground/80">
                  {match.innings[1].runs}/{match.innings[1].wickets}
                  <span className="text-muted-foreground text-[10px] ml-0.5">
                    ({match.innings[1].overs})
                  </span>
                </p>
              )}
              {!match.innings[1] && (
                <p className="text-[10px] text-muted-foreground truncate max-w-[90px] text-right">
                  {match.team2.split(" ").slice(-1)[0]}
                </p>
              )}
            </div>
            <div
              className={`size-9 rounded-full ${t2.bg} border border-border/20 flex items-center justify-center shrink-0`}
            >
              <span className={`text-xs font-display font-black ${t2.text}`}>
                {match.team2Short[0]}
              </span>
            </div>
          </div>
        </div>

        {/* Result or live batters */}
        {isCompleted && match.result && (
          <p className="mt-3 text-center text-[11px] text-muted-foreground bg-muted/20 rounded-lg px-3 py-1.5 flex items-center justify-center gap-1.5">
            <Trophy size={10} className="text-primary shrink-0" />
            {match.result}
          </p>
        )}
        {isLive && match.currentBatters && (
          <p className="mt-3 text-center text-[11px] text-foreground/70 font-mono bg-primary/5 border border-primary/10 rounded-lg px-3 py-1.5">
            {match.currentBatters}
          </p>
        )}

        {/* Venue & Time meta */}
        <div className="mt-3 flex items-center gap-3 text-[10px] text-muted-foreground">
          <span className="flex items-center gap-1 min-w-0 flex-1">
            <MapPin size={9} className="shrink-0" />
            <span className="truncate">{match.venue.split(",")[0]}</span>
          </span>
          {match.status !== "scheduled" && (
            <span className="flex items-center gap-1 shrink-0">
              <Clock size={9} />
              {match.time}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

// ─── Filter tab component ─────────────────────────────────────────────────────
function FilterTab({
  active,
  onClick,
  children,
  count,
  "data-ocid": dataOcid,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  count?: number;
  "data-ocid"?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-ocid={dataOcid}
      className={`relative px-4 py-2 text-sm font-display font-bold rounded-lg transition-smooth flex items-center gap-2 ${
        active
          ? "bg-primary/15 text-primary border border-primary/30"
          : "text-muted-foreground hover:text-foreground hover:bg-muted/20 border border-transparent"
      }`}
    >
      {children}
      {count !== undefined && count > 0 && (
        <span
          className={`text-[10px] font-mono rounded-full px-1.5 py-0.5 min-w-[18px] text-center ${
            active
              ? "bg-primary/25 text-primary"
              : "bg-muted/40 text-muted-foreground"
          }`}
        >
          {count}
        </span>
      )}
      {active && (
        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 gradient-primary rounded-full" />
      )}
    </button>
  );
}

// ─── Main Schedule Page ───────────────────────────────────────────────────────
export default function SchedulePage() {
  const { isLoading } = useMatches();
  const [statusFilter, setStatusFilter] = useState<MatchStatus | "all">("all");
  const [teamFilter, setTeamFilter] = useState<string>("all");

  const allMatches = EXTENDED_MATCHES;

  const counts = useMemo(
    () => ({
      all: allMatches.length,
      upcoming: allMatches.filter((m) => m.status === "scheduled").length,
      live: allMatches.filter((m) => m.status === "live").length,
      completed: allMatches.filter((m) => m.status === "completed").length,
    }),
    [allMatches],
  );

  const filtered = useMemo(() => {
    let result = allMatches;
    if (statusFilter !== "all") {
      result = result.filter((m) => m.status === statusFilter);
    }
    if (teamFilter !== "all") {
      result = result.filter(
        (m) => m.team1Short === teamFilter || m.team2Short === teamFilter,
      );
    }
    // Sort: live first, then by date asc
    return [...result].sort((a, b) => {
      if (a.status === "live" && b.status !== "live") return -1;
      if (b.status === "live" && a.status !== "live") return 1;
      return a.date.localeCompare(b.date);
    });
  }, [allMatches, statusFilter, teamFilter]);

  const groupedMatches = useMemo(() => groupByDate(filtered), [filtered]);
  const sortedDates = useMemo(
    () =>
      Array.from(groupedMatches.keys()).sort((a, b) => {
        // Live matches date always first
        const aHasLive = (groupedMatches.get(a) ?? []).some(
          (m) => m.status === "live",
        );
        const bHasLive = (groupedMatches.get(b) ?? []).some(
          (m) => m.status === "live",
        );
        if (aHasLive && !bHasLive) return -1;
        if (bHasLive && !aHasLive) return 1;
        return a.localeCompare(b);
      }),
    [groupedMatches],
  );

  const today = new Date().toISOString().split("T")[0];

  return (
    <div
      className="max-w-4xl mx-auto px-4 md:px-6 py-6 space-y-6"
      data-ocid="schedule.page"
    >
      {/* ── Page Header ── */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
      >
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <div className="size-8 rounded-lg gradient-primary flex items-center justify-center shadow-elevated">
              <Calendar size={15} className="text-primary-foreground" />
            </div>
            <h1 className="text-2xl md:text-3xl font-display font-black text-foreground">
              IPL 2025 Schedule
            </h1>
          </div>
          <p className="text-sm text-muted-foreground ml-10.5">
            {allMatches.length} matches · Season in progress
          </p>
        </div>

        {/* Team filter */}
        <div
          className="flex items-center gap-2 sm:self-start"
          data-ocid="schedule.team_filter"
        >
          <Filter size={13} className="text-muted-foreground shrink-0" />
          <Select value={teamFilter} onValueChange={setTeamFilter}>
            <SelectTrigger
              className="w-36 h-9 text-xs bg-card border-border/20 font-display"
              data-ocid="schedule.team_filter.select"
            >
              <SelectValue placeholder="All Teams" />
            </SelectTrigger>
            <SelectContent className="bg-popover border-border/20">
              <SelectItem value="all" className="text-xs font-display">
                All Teams
              </SelectItem>
              {ALL_TEAMS.map((t) => (
                <SelectItem key={t} value={t} className="text-xs font-display">
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </motion.div>

      {/* ── Status filter tabs ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5"
        data-ocid="schedule.filter_tabs"
      >
        <FilterTab
          active={statusFilter === "all"}
          onClick={() => setStatusFilter("all")}
          count={counts.all}
          data-ocid="schedule.filter.all_tab"
        >
          All
        </FilterTab>
        {counts.live > 0 && (
          <FilterTab
            active={statusFilter === "live"}
            onClick={() => setStatusFilter("live")}
            count={counts.live}
            data-ocid="schedule.filter.live_tab"
          >
            <span className="size-1.5 rounded-full bg-primary live-pulse inline-block" />
            Live
          </FilterTab>
        )}
        <FilterTab
          active={statusFilter === "scheduled"}
          onClick={() => setStatusFilter("scheduled")}
          count={counts.upcoming}
          data-ocid="schedule.filter.upcoming_tab"
        >
          Upcoming
        </FilterTab>
        <FilterTab
          active={statusFilter === "completed"}
          onClick={() => setStatusFilter("completed")}
          count={counts.completed}
          data-ocid="schedule.filter.completed_tab"
        >
          Completed
        </FilterTab>
      </motion.div>

      {/* ── Match List ── */}
      {isLoading ? (
        <div className="space-y-6">
          {["sk1", "sk2", "sk3"].map((k) => (
            <MatchCardSkeleton key={k} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass rounded-xl p-12 text-center border border-border/10"
          data-ocid="schedule.empty_state"
        >
          <p className="text-4xl mb-3">🏏</p>
          <p className="font-display font-bold text-foreground text-lg">
            No matches found
          </p>
          <p className="text-sm text-muted-foreground mt-1.5 mb-4">
            Try changing your filters
          </p>
          <Button
            variant="outline"
            size="sm"
            className="border-border/20 text-muted-foreground hover:text-foreground"
            onClick={() => {
              setStatusFilter("all");
              setTeamFilter("all");
            }}
            data-ocid="schedule.clear_filters_button"
          >
            Clear Filters
          </Button>
        </motion.div>
      ) : (
        <div className="space-y-8" data-ocid="schedule.matches_list">
          <AnimatePresence mode="popLayout">
            {sortedDates.map((date, dateIndex) => {
              const matchesForDate = groupedMatches.get(date) ?? [];
              const isToday = date === today;
              const hasLive = matchesForDate.some((m) => m.status === "live");

              return (
                <motion.section
                  key={date}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{
                    duration: 0.3,
                    delay: dateIndex * 0.05,
                  }}
                  data-ocid={`schedule.date_group.item.${dateIndex + 1}`}
                >
                  {/* Date group header */}
                  <div className="flex items-center gap-3 mb-4">
                    {/* Timeline dot */}
                    <div
                      className={`size-3 rounded-full shrink-0 ${
                        hasLive
                          ? "bg-primary live-pulse"
                          : isToday
                            ? "gradient-primary"
                            : "bg-muted/60"
                      }`}
                    />
                    <div className="flex items-center gap-2.5 flex-1 min-w-0">
                      <h2
                        className={`text-sm font-display font-bold truncate ${
                          hasLive
                            ? "text-primary"
                            : isToday
                              ? "text-foreground"
                              : "text-muted-foreground"
                        }`}
                      >
                        {formatDateHeader(date)}
                        {isToday && !hasLive && (
                          <span className="ml-2 text-[10px] font-mono text-accent bg-accent/10 border border-accent/20 px-1.5 py-0.5 rounded-full">
                            Today
                          </span>
                        )}
                      </h2>
                      <Badge
                        variant="secondary"
                        className="shrink-0 text-[10px] h-5 px-1.5 font-mono bg-muted/30 text-muted-foreground border-border/15"
                        data-ocid={`schedule.match_count.item.${dateIndex + 1}`}
                      >
                        {matchesForDate.length}{" "}
                        {matchesForDate.length === 1 ? "match" : "matches"}
                      </Badge>
                    </div>
                    {/* Horizontal divider line */}
                    <div className="flex-1 h-px bg-border/15 hidden sm:block" />
                  </div>

                  {/* Matches for this date */}
                  <div className="pl-6 grid grid-cols-1 md:grid-cols-2 gap-3">
                    <AnimatePresence>
                      {matchesForDate.map((match, mi) => (
                        <ScheduleMatchCard
                          key={match.id}
                          match={match}
                          index={mi}
                        />
                      ))}
                    </AnimatePresence>
                  </div>
                </motion.section>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
