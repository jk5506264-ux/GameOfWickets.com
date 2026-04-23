import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { createRoute } from "@tanstack/react-router";
import {
  Activity,
  AlertCircle,
  Calendar,
  Clock,
  MapPin,
  RefreshCw,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { AdPlaceholder } from "../components/shared/AdPlaceholder";
import { LiveScoreBadge } from "../components/shared/LiveScoreBadge";
import { MatchCardSkeleton } from "../components/shared/LoadingSkeleton";
import { useCommentary, useMatches } from "../hooks/useCricket";
import type { Commentary, Match } from "../types/cricket";
import { Route as rootRoute } from "./__root";

// ─── Route ───────────────────────────────────────────────────────────────────

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/live-scores",
  component: LiveScoresPage,
});

// ─── Sample scorecard data (rich scorecard for live match) ───────────────────

interface BatterRow {
  name: string;
  runs: number;
  balls: number;
  fours: number;
  sixes: number;
  sr: string;
  status: string;
}

interface BowlerRow {
  name: string;
  overs: string;
  runs: number;
  wickets: number;
  eco: string;
}

const BATTING_SCORECARD: BatterRow[] = [
  {
    name: "Y. Jaiswal",
    runs: 72,
    balls: 46,
    fours: 8,
    sixes: 3,
    sr: "156.5",
    status: "c Pollard b Bumrah",
  },
  {
    name: "J. Roy",
    runs: 28,
    balls: 19,
    fours: 4,
    sixes: 0,
    sr: "147.4",
    status: "b T. David",
  },
  {
    name: "S. Samson (c)",
    runs: 44,
    balls: 31,
    fours: 3,
    sixes: 2,
    sr: "141.9",
    status: "c SKY b Hardik",
  },
  {
    name: "D. Padikkal",
    runs: 18,
    balls: 14,
    fours: 2,
    sixes: 0,
    sr: "128.6",
    status: "run out (Ishan)",
  },
  {
    name: "R. Parag",
    runs: 11,
    balls: 10,
    fours: 1,
    sixes: 0,
    sr: "110.0",
    status: "not out",
  },
  {
    name: "S. Dube",
    runs: 5,
    balls: 4,
    fours: 0,
    sixes: 0,
    sr: "125.0",
    status: "not out",
  },
];

const BOWLING_SCORECARD: BowlerRow[] = [
  { name: "J. Bumrah", overs: "4.0", runs: 28, wickets: 2, eco: "7.00" },
  { name: "Hardik Pandya", overs: "4.0", runs: 38, wickets: 1, eco: "9.50" },
  { name: "T. David", overs: "2.0", runs: 22, wickets: 1, eco: "11.00" },
  { name: "P. Chawla", overs: "4.0", runs: 36, wickets: 1, eco: "9.00" },
  { name: "T. Boult", overs: "4.0", runs: 31, wickets: 1, eco: "7.75" },
  { name: "K. Pandya", overs: "2.0", runs: 23, wickets: 0, eco: "11.50" },
];

const KEY_MOMENTS = [
  {
    over: "17.5",
    type: "four",
    text: "T. David flays through covers for FOUR!",
  },
  {
    over: "17.3",
    type: "six",
    text: "W. Sundar launches Chahal over long-on — SIX!",
  },
  {
    over: "16.6",
    type: "wicket",
    text: "WICKET! Bumrah removes Pollard for 12",
  },
  {
    over: "14.2",
    type: "milestone",
    text: "50-partnership between Sundar & David",
  },
  {
    over: "11.4",
    type: "wicket",
    text: "WICKET! Boult sends back R. Parag — 3rd down",
  },
  {
    over: "8.1",
    type: "six",
    text: "Samson launches Bumrah for a massive SIX over mid-wicket!",
  },
  {
    over: "3.3",
    type: "wicket",
    text: "WICKET! J. Roy caught behind off Hardik Pandya",
  },
];

// Simulated live balls that cycle through every 5 seconds
const LIVE_UPDATES: Commentary[] = [
  {
    matchId: "m1",
    ballNumber: "18.1",
    runs: 1,
    isWicket: false,
    text: "Single off Chawla. Good running between the wickets. MI need 17 off 11!",
  },
  {
    matchId: "m1",
    ballNumber: "18.2",
    runs: 6,
    isWicket: false,
    text: "SIX! T. David hits it clean over long-on! That's gone miles! MI need 11 off 10!",
  },
  {
    matchId: "m1",
    ballNumber: "18.3",
    runs: 0,
    isWicket: false,
    text: "Dot ball. Chawla beats the bat with a googly. Good bowling under pressure!",
  },
  {
    matchId: "m1",
    ballNumber: "18.4",
    runs: 4,
    isWicket: false,
    text: "FOUR! Sundar guides it fine, ball races away! MI need 7 off 8!",
  },
  {
    matchId: "m1",
    ballNumber: "18.5",
    runs: 2,
    isWicket: false,
    text: "Two more. They've run well. MI need 5 off 7 balls!",
  },
  {
    matchId: "m1",
    ballNumber: "18.6",
    runs: 0,
    isWicket: true,
    wicketInfo: "W. Sundar c Samson b Chahal 38",
    text: "WICKET! Sundar chips it straight to cover point. Big moment for RR! MI need 5 off 6 with 2 wickets in hand!",
  },
];

// ─── Tab type ─────────────────────────────────────────────────────────────────

type TabFilter = "live" | "upcoming" | "recent";

// ─── Component ───────────────────────────────────────────────────────────────

function LiveScoresPage() {
  const [activeTab, setActiveTab] = useState<TabFilter>("live");
  const [selectedMatchId, setSelectedMatchId] = useState<string | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [liveCommentary, setLiveCommentary] = useState<Commentary[]>([]);
  const [liveUpdateIdx, setLiveUpdateIdx] = useState(0);
  const liveIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const { data: allMatches, isLoading } = useMatches();
  const { data: baseCommentary } = useCommentary("m1");

  const liveMatches = allMatches?.filter((m) => m.status === "live") ?? [];
  const upcomingMatches =
    allMatches?.filter((m) => m.status === "scheduled") ?? [];
  const recentMatches =
    allMatches?.filter((m) => m.status === "completed") ?? [];

  const filteredMatches =
    activeTab === "live"
      ? liveMatches
      : activeTab === "upcoming"
        ? upcomingMatches
        : recentMatches;

  const selectedMatch =
    allMatches?.find((m) => m.id === selectedMatchId) ?? null;

  // Init commentary from base data
  useEffect(() => {
    if (baseCommentary) setLiveCommentary(baseCommentary);
  }, [baseCommentary]);

  // Auto-simulate live commentary every 5s for live matches
  useEffect(() => {
    const hasLive = liveMatches.length > 0;
    if (!hasLive) return;

    liveIntervalRef.current = setInterval(() => {
      const next = LIVE_UPDATES[liveUpdateIdx % LIVE_UPDATES.length];
      setLiveCommentary((prev) => [next, ...prev.slice(0, 14)]);
      setLiveUpdateIdx((i) => i + 1);
      setLastUpdated(new Date());
    }, 5000);

    return () => {
      if (liveIntervalRef.current) clearInterval(liveIntervalRef.current);
    };
  }, [liveMatches.length, liveUpdateIdx]);

  function openMatchDetail(matchId: string) {
    setSelectedMatchId(matchId);
    setSheetOpen(true);
  }

  function formatTime(d: Date) {
    return d.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  }

  return (
    <div
      className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 space-y-6"
      data-ocid="live_scores.page"
    >
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3"
      >
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <Activity size={18} className="text-primary" />
            <h1 className="font-display font-black text-2xl md:text-3xl text-foreground">
              Live Scores
            </h1>
            {liveMatches.length > 0 && (
              <span className="text-xs font-display font-bold text-primary bg-primary/15 border border-primary/25 px-2 py-0.5 rounded-full live-pulse">
                {liveMatches.length} LIVE
              </span>
            )}
          </div>
          <p className="text-xs text-muted-foreground">
            IPL 2025 — Real-time match updates
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <RefreshCw
            size={11}
            className="animate-spin [animation-duration:3s]"
          />
          <span>Updated {formatTime(lastUpdated)}</span>
        </div>
      </motion.div>

      {/* Tab Filter */}
      <div data-ocid="live_scores.filter.tab">
        <Tabs
          value={activeTab}
          onValueChange={(v) => setActiveTab(v as TabFilter)}
        >
          <TabsList className="glass border border-border/15 h-9">
            <TabsTrigger
              value="live"
              className="data-[state=active]:bg-primary/15 data-[state=active]:text-primary text-xs font-display font-bold uppercase tracking-wide"
              data-ocid="live_scores.filter.live_tab"
            >
              <span className="size-1.5 rounded-full bg-primary live-pulse mr-1.5" />
              Live {liveMatches.length > 0 && `(${liveMatches.length})`}
            </TabsTrigger>
            <TabsTrigger
              value="upcoming"
              className="data-[state=active]:bg-accent/15 data-[state=active]:text-accent text-xs font-display font-bold uppercase tracking-wide"
              data-ocid="live_scores.filter.upcoming_tab"
            >
              <Calendar size={11} className="mr-1.5" />
              Upcoming{" "}
              {upcomingMatches.length > 0 && `(${upcomingMatches.length})`}
            </TabsTrigger>
            <TabsTrigger
              value="recent"
              className="data-[state=active]:bg-muted/40 data-[state=active]:text-foreground text-xs font-display font-bold uppercase tracking-wide"
              data-ocid="live_scores.filter.recent_tab"
            >
              <Trophy size={11} className="mr-1.5" />
              Recent {recentMatches.length > 0 && `(${recentMatches.length})`}
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Matches Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <MatchCardSkeleton key={i} />
          ))}
        </div>
      ) : filteredMatches.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass rounded-2xl p-12 text-center border border-border/10"
          data-ocid="live_scores.empty_state"
        >
          <p className="text-5xl mb-4">
            {activeTab === "live"
              ? "🏏"
              : activeTab === "upcoming"
                ? "📅"
                : "📋"}
          </p>
          <p className="font-display font-bold text-foreground text-lg">
            {activeTab === "live"
              ? "No live matches right now"
              : activeTab === "upcoming"
                ? "No upcoming matches scheduled"
                : "No recent results"}
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            {activeTab === "live"
              ? "Check back during match hours — IPL matches start at 3:30 PM or 7:30 PM IST"
              : "Check back soon for the full schedule"}
          </p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredMatches.map((match, i) => (
            <MatchDetailCard
              key={match.id}
              match={match}
              index={i}
              commentary={match.id === "m1" ? liveCommentary : []}
              onExpand={() => openMatchDetail(match.id)}
            />
          ))}
        </div>
      )}

      {/* Live Match Full Section (for live matches only) */}
      {activeTab === "live" && liveMatches.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {/* Commentary Column */}
          <div className="lg:col-span-2 space-y-4">
            <CommentarySection commentary={liveCommentary} />
            <KeyMomentsSection />
          </div>
          {/* Sidebar */}
          <div className="space-y-4">
            <MatchInfoCard match={liveMatches[0]} />
            <AdPlaceholder
              type="rectangle"
              label="Dream11 — Play Fantasy Cricket"
            />
          </div>
        </motion.div>
      )}

      {/* Bottom Ad */}
      <AdPlaceholder
        type="leaderboard"
        label="IPL 2025 Official Partner — TATA"
        className="mt-4"
      />

      {/* Match Detail Sheet */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent
          side="right"
          className="w-full sm:max-w-2xl glass-elevated border-l border-border/20 p-0"
          data-ocid="live_scores.dialog"
        >
          {selectedMatch && (
            <MatchDetailSheet
              match={selectedMatch}
              commentary={selectedMatch.id === "m1" ? liveCommentary : []}
              onClose={() => setSheetOpen(false)}
            />
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}

// ─── Match Detail Card ─────────────────────────────────────────────────────────

interface MatchDetailCardProps {
  match: Match;
  index: number;
  commentary: Commentary[];
  onExpand: () => void;
}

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

function MatchDetailCard({
  match,
  index,
  commentary,
  onExpand,
}: MatchDetailCardProps) {
  const isLive = match.status === "live";
  const isCompleted = match.status === "completed";
  const t1Color = TEAM_COLORS[match.team1Short] ?? "text-foreground";
  const t2Color = TEAM_COLORS[match.team2Short] ?? "text-foreground";
  const latestBall = commentary[0];

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.08 }}
      data-ocid={`live_scores.match_card.item.${index + 1}`}
      className={`glass rounded-xl overflow-hidden border transition-smooth cursor-pointer group ${
        isLive
          ? "border-primary/25 shadow-accent"
          : "border-border/10 hover:border-border/25"
      }`}
      onClick={onExpand}
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onExpand()}
    >
      {/* Status Bar */}
      <div
        className={`px-4 py-2 flex items-center justify-between border-b ${
          isLive
            ? "border-primary/15 bg-primary/5"
            : "border-border/10 bg-muted/10"
        }`}
      >
        <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">
          IPL 2025 • Match {match.matchNumber ?? "–"}
        </span>
        {isLive && <LiveScoreBadge size="sm" />}
        {isCompleted && (
          <Badge
            variant="secondary"
            className="text-[9px] font-display font-bold uppercase"
          >
            Final
          </Badge>
        )}
        {match.status === "scheduled" && (
          <Badge className="text-[9px] font-display font-bold uppercase bg-accent/15 text-accent border-accent/25">
            Upcoming
          </Badge>
        )}
      </div>

      <div className="px-4 py-4">
        {/* Teams & Scores */}
        <div className="grid grid-cols-3 items-center gap-3 mb-3">
          <div className="text-center">
            <div className="size-11 mx-auto rounded-full glass border border-border/20 flex items-center justify-center mb-1.5">
              <span className={`text-sm font-display font-black ${t1Color}`}>
                {match.team1Short[0]}
              </span>
            </div>
            <p className={`font-display font-black text-base ${t1Color}`}>
              {match.team1Short}
            </p>
            {match.innings[0] && (
              <p className="text-xs font-mono text-foreground font-semibold mt-0.5">
                {match.innings[0].runs}/{match.innings[0].wickets}
                <span className="text-muted-foreground text-[10px] ml-0.5">
                  ({match.innings[0].overs})
                </span>
              </p>
            )}
          </div>

          <div className="text-center">
            <span className="text-sm font-display font-bold text-muted-foreground">
              vs
            </span>
            {isLive && match.innings[1] && (
              <div className="mt-1 glass rounded-lg px-1.5 py-1 border border-primary/15">
                <p className="text-[10px] text-primary font-mono font-semibold">
                  {match.innings[1].runs}/{match.innings[1].wickets}
                </p>
                <p className="text-[9px] text-muted-foreground">
                  ({match.innings[1].overs} ov)
                </p>
                <p className="text-[9px] text-primary/70 font-mono">
                  TGT: {(match.innings[0]?.runs ?? 0) + 1}
                </p>
              </div>
            )}
          </div>

          <div className="text-center">
            <div className="size-11 mx-auto rounded-full glass border border-border/20 flex items-center justify-center mb-1.5">
              <span className={`text-sm font-display font-black ${t2Color}`}>
                {match.team2Short[0]}
              </span>
            </div>
            <p className={`font-display font-black text-base ${t2Color}`}>
              {match.team2Short}
            </p>
            {match.innings[1] && !isLive && (
              <p className="text-xs font-mono text-foreground font-semibold mt-0.5">
                {match.innings[1].runs}/{match.innings[1].wickets}
                <span className="text-muted-foreground text-[10px] ml-0.5">
                  ({match.innings[1].overs})
                </span>
              </p>
            )}
          </div>
        </div>

        {/* Live latest ball */}
        {isLive && latestBall && (
          <AnimatePresence mode="wait">
            <motion.div
              key={latestBall.ballNumber}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className={`text-center text-[10px] font-mono rounded-lg px-2 py-1.5 mb-2 ${
                latestBall.isWicket
                  ? "bg-destructive/10 border border-destructive/25 text-destructive"
                  : latestBall.runs >= 6
                    ? "bg-primary/10 border border-primary/20 text-primary"
                    : "bg-muted/30 border border-border/10 text-foreground/70"
              }`}
            >
              <span className="font-bold">{latestBall.ballNumber}:</span>{" "}
              {latestBall.text.slice(0, 60)}…
            </motion.div>
          </AnimatePresence>
        )}

        {/* Result */}
        {isCompleted && match.result && (
          <p className="text-center text-[11px] text-muted-foreground bg-muted/20 rounded-lg px-3 py-1.5 mb-2">
            {match.result}
          </p>
        )}

        {/* Live batters */}
        {isLive && match.currentBatters && (
          <p className="text-center text-[10px] font-mono text-foreground/60 bg-primary/5 border border-primary/10 rounded-lg px-2 py-1 mb-2">
            🏏 {match.currentBatters}
          </p>
        )}

        {/* Meta */}
        <div className="flex items-center justify-between text-[10px] text-muted-foreground mt-2">
          <span className="flex items-center gap-1 min-w-0">
            <MapPin size={9} />
            <span className="truncate">{match.venue.split(",")[0]}</span>
          </span>
          <span className="flex items-center gap-1 shrink-0">
            <Clock size={9} />
            {match.status === "scheduled" ? match.time : match.date}
          </span>
        </div>

        {/* Expand CTA */}
        <div className="mt-3 pt-3 border-t border-border/10">
          <Button
            variant="outline"
            size="sm"
            className="w-full text-[11px] border-border/20 hover:border-primary/40 hover:text-primary transition-smooth h-7 group-hover:border-primary/30"
            data-ocid={`live_scores.scorecard_button.${index + 1}`}
          >
            {isLive
              ? "Full Scorecard & Commentary"
              : isCompleted
                ? "View Scorecard"
                : "Match Preview"}
          </Button>
        </div>
      </div>
    </motion.article>
  );
}

// ─── Commentary Section ────────────────────────────────────────────────────────

function CommentarySection({ commentary }: { commentary: Commentary[] }) {
  return (
    <div
      className="glass rounded-xl border border-border/10 overflow-hidden"
      data-ocid="live_scores.commentary_section"
    >
      <div className="px-5 py-3 border-b border-border/10 flex items-center justify-between bg-muted/10">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-primary live-pulse" />
          <h3 className="font-display font-bold text-sm text-foreground uppercase tracking-wide">
            Live Commentary
          </h3>
        </div>
        <span className="text-[10px] font-mono text-muted-foreground">
          RR vs MI • Match 48
        </span>
      </div>

      <div
        className="divide-y divide-border/8"
        data-ocid="live_scores.commentary_list"
      >
        <AnimatePresence initial={false}>
          {commentary.slice(0, 10).map((c, i) => (
            <motion.div
              key={`${c.ballNumber}-${c.text.slice(0, 10)}`}
              initial={{
                opacity: 0,
                x: -8,
                backgroundColor: "oklch(0.68 0.18 38 / 0.08)",
              }}
              animate={{
                opacity: 1,
                x: 0,
                backgroundColor: "oklch(0 0 0 / 0)",
              }}
              transition={{ duration: 0.4 }}
              data-ocid={`live_scores.commentary.item.${i + 1}`}
              className={`flex gap-3 px-5 py-3 ${
                c.isWicket
                  ? "bg-destructive/5 border-l-2 border-destructive/50"
                  : i === 0
                    ? "bg-primary/4"
                    : ""
              }`}
            >
              {/* Ball number */}
              <div className="shrink-0 w-12">
                <span
                  className={`font-mono text-[11px] font-bold ${
                    c.isWicket ? "text-destructive" : "text-primary"
                  }`}
                >
                  {c.ballNumber}
                </span>
              </div>

              {/* Run badge */}
              <div className="shrink-0 mt-0.5">
                <span
                  className={`size-5 rounded-full flex items-center justify-center text-[9px] font-black ${
                    c.isWicket
                      ? "bg-destructive/20 text-destructive"
                      : c.runs >= 6
                        ? "bg-primary/20 text-primary"
                        : c.runs >= 4
                          ? "bg-accent/20 text-accent"
                          : c.runs === 0
                            ? "bg-muted/40 text-muted-foreground"
                            : "bg-foreground/10 text-foreground/70"
                  }`}
                >
                  {c.isWicket ? "W" : c.runs}
                </span>
              </div>

              {/* Commentary text */}
              <div className="flex-1 min-w-0">
                {c.isWicket && (
                  <p className="text-xs font-display font-black text-destructive mb-0.5">
                    WICKET! {c.wicketInfo}
                  </p>
                )}
                <p className="text-xs text-foreground/75 leading-relaxed">
                  {c.text}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {commentary.length === 0 && (
          <div
            className="px-5 py-8 text-center"
            data-ocid="live_scores.commentary.empty_state"
          >
            <p className="text-muted-foreground text-sm">Loading commentary…</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Key Moments ────────────────────────────────────────────────────────────────

function KeyMomentsSection() {
  return (
    <div
      className="glass rounded-xl border border-border/10 overflow-hidden"
      data-ocid="live_scores.key_moments"
    >
      <div className="px-5 py-3 border-b border-border/10 bg-muted/10">
        <div className="flex items-center gap-2">
          <Zap size={13} className="text-primary" />
          <h3 className="font-display font-bold text-sm text-foreground uppercase tracking-wide">
            Key Moments
          </h3>
        </div>
      </div>
      <div className="p-4 space-y-2">
        {KEY_MOMENTS.map((moment, i) => (
          <motion.div
            key={`moment-${moment.over}-${i}`}
            initial={{ opacity: 0, x: -6 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            data-ocid={`live_scores.key_moment.item.${i + 1}`}
            className="flex items-start gap-3 py-1.5"
          >
            <span className="shrink-0 font-mono text-[10px] text-muted-foreground w-9 mt-0.5">
              Ov {moment.over}
            </span>
            <span
              className={`shrink-0 size-5 rounded-full flex items-center justify-center text-[9px] font-black ${
                moment.type === "wicket"
                  ? "bg-destructive/20 text-destructive"
                  : moment.type === "six"
                    ? "bg-primary/20 text-primary"
                    : moment.type === "four"
                      ? "bg-accent/20 text-accent"
                      : "bg-muted/40 text-muted-foreground"
              }`}
            >
              {moment.type === "wicket"
                ? "W"
                : moment.type === "six"
                  ? "6"
                  : moment.type === "four"
                    ? "4"
                    : "★"}
            </span>
            <p className="text-xs text-foreground/75 leading-relaxed">
              {moment.text}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ─── Match Info Card ────────────────────────────────────────────────────────────

function MatchInfoCard({ match }: { match: Match }) {
  return (
    <div
      className="glass rounded-xl border border-border/10 overflow-hidden"
      data-ocid="live_scores.match_info_card"
    >
      <div className="px-5 py-3 border-b border-border/10 bg-muted/10">
        <div className="flex items-center gap-2">
          <Users size={13} className="text-accent" />
          <h3 className="font-display font-bold text-sm text-foreground uppercase tracking-wide">
            Match Info
          </h3>
        </div>
      </div>
      <div className="p-4 space-y-3 text-xs">
        <div className="flex items-start gap-2.5">
          <MapPin size={12} className="text-muted-foreground mt-0.5 shrink-0" />
          <div>
            <p className="text-muted-foreground font-medium">Venue</p>
            <p className="text-foreground/80">{match.venue}</p>
          </div>
        </div>
        <div className="flex items-start gap-2.5">
          <Calendar
            size={12}
            className="text-muted-foreground mt-0.5 shrink-0"
          />
          <div>
            <p className="text-muted-foreground font-medium">Date & Time</p>
            <p className="text-foreground/80">
              {match.date} • {match.time}
            </p>
          </div>
        </div>
        {match.tossInfo && (
          <div className="flex items-start gap-2.5">
            <AlertCircle
              size={12}
              className="text-muted-foreground mt-0.5 shrink-0"
            />
            <div>
              <p className="text-muted-foreground font-medium">Toss</p>
              <p className="text-foreground/80">{match.tossInfo}</p>
            </div>
          </div>
        )}
        {match.currentBowler && (
          <div className="flex items-start gap-2.5">
            <Activity size={12} className="text-primary mt-0.5 shrink-0" />
            <div>
              <p className="text-muted-foreground font-medium">
                Current Bowler
              </p>
              <p className="text-foreground/80">{match.currentBowler}</p>
            </div>
          </div>
        )}
        {match.status === "completed" && (
          <div className="flex items-start gap-2.5">
            <Trophy
              size={12}
              className="text-[oklch(0.78_0.12_75)] mt-0.5 shrink-0"
            />
            <div>
              <p className="text-muted-foreground font-medium">Result</p>
              <p className="text-foreground/80">{match.result}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Match Detail Sheet (full scorecard + commentary) ─────────────────────────

interface MatchDetailSheetProps {
  match: Match;
  commentary: Commentary[];
  onClose: () => void;
}

function MatchDetailSheet({
  match,
  commentary,
  onClose,
}: MatchDetailSheetProps) {
  const [scorecardTab, setScorecardTab] = useState<
    "batting" | "bowling" | "commentary"
  >("batting");
  const isLive = match.status === "live";
  const isCompleted = match.status === "completed";
  const t1Color = TEAM_COLORS[match.team1Short] ?? "text-foreground";
  const t2Color = TEAM_COLORS[match.team2Short] ?? "text-foreground";

  return (
    <>
      <SheetHeader className="px-5 py-4 border-b border-border/15 bg-muted/10">
        <div className="flex items-center justify-between">
          <SheetTitle className="font-display font-black text-base text-foreground">
            {match.team1Short} vs {match.team2Short}
            <span className="text-muted-foreground font-mono text-xs font-normal ml-2">
              Match {match.matchNumber}
            </span>
          </SheetTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground"
            data-ocid="live_scores.close_button"
          >
            ✕
          </Button>
        </div>
        {/* Score summary */}
        <div className="grid grid-cols-3 items-center gap-3 mt-3">
          <div className="text-center">
            <p className={`font-display font-black text-xl ${t1Color}`}>
              {match.team1Short}
            </p>
            {match.innings[0] && (
              <p className="font-mono text-sm text-foreground">
                {match.innings[0].runs}/{match.innings[0].wickets}
                <span className="text-[10px] text-muted-foreground ml-1">
                  ({match.innings[0].overs} ov)
                </span>
              </p>
            )}
          </div>
          <div className="text-center">
            {isLive && <LiveScoreBadge size="sm" />}
            {isCompleted && (
              <Badge variant="secondary" className="text-[9px] font-bold">
                Final
              </Badge>
            )}
            {match.status === "scheduled" && (
              <Badge className="text-[9px] bg-accent/15 text-accent border-accent/25">
                Upcoming
              </Badge>
            )}
          </div>
          <div className="text-center">
            <p className={`font-display font-black text-xl ${t2Color}`}>
              {match.team2Short}
            </p>
            {match.innings[1] && (
              <p className="font-mono text-sm text-foreground">
                {match.innings[1].runs}/{match.innings[1].wickets}
                <span className="text-[10px] text-muted-foreground ml-1">
                  ({match.innings[1].overs} ov)
                </span>
              </p>
            )}
          </div>
        </div>
        {isLive && match.currentBatters && (
          <p className="text-center text-[10px] font-mono text-primary/80 bg-primary/5 border border-primary/10 rounded-lg px-2 py-1 mt-2">
            🏏 {match.currentBatters} • 🎳 {match.currentBowler}
          </p>
        )}
        {isCompleted && match.result && (
          <p className="text-center text-[11px] text-muted-foreground bg-muted/20 rounded-lg px-3 py-1.5 mt-2">
            {match.result}
          </p>
        )}
        {match.tossInfo && (
          <p className="text-center text-[10px] text-muted-foreground mt-1">
            ⚖️ {match.tossInfo}
          </p>
        )}
      </SheetHeader>

      {/* Scorecard Tabs */}
      <div className="px-5 py-3 border-b border-border/10">
        <Tabs
          value={scorecardTab}
          onValueChange={(v) => setScorecardTab(v as typeof scorecardTab)}
        >
          <TabsList className="glass border border-border/15 h-8 w-full">
            <TabsTrigger
              value="batting"
              className="flex-1 text-[10px] font-display font-bold uppercase data-[state=active]:bg-primary/15 data-[state=active]:text-primary"
              data-ocid="live_scores.scorecard.batting_tab"
            >
              Batting
            </TabsTrigger>
            <TabsTrigger
              value="bowling"
              className="flex-1 text-[10px] font-display font-bold uppercase data-[state=active]:bg-accent/15 data-[state=active]:text-accent"
              data-ocid="live_scores.scorecard.bowling_tab"
            >
              Bowling
            </TabsTrigger>
            <TabsTrigger
              value="commentary"
              className="flex-1 text-[10px] font-display font-bold uppercase data-[state=active]:bg-secondary/15 data-[state=active]:text-secondary"
              data-ocid="live_scores.scorecard.commentary_tab"
            >
              {isLive ? "🔴 Live" : "Commentary"}
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <ScrollArea className="flex-1 h-[calc(100vh-320px)]">
        <div className="px-5 py-4">
          {/* Batting Scorecard */}
          {scorecardTab === "batting" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              <p className="text-[10px] font-display font-bold uppercase tracking-widest text-muted-foreground mb-3">
                {match.team1Short} Innings — {match.innings[0]?.runs ?? 0}/
                {match.innings[0]?.wickets ?? 0}
              </p>
              <div className="glass rounded-xl border border-border/10 overflow-hidden mb-6">
                <table
                  className="w-full text-xs"
                  data-ocid="live_scores.batting_table"
                >
                  <thead>
                    <tr className="border-b border-border/15 bg-muted/15">
                      <th className="text-left px-3 py-2 font-display font-bold text-[10px] uppercase text-muted-foreground">
                        Batter
                      </th>
                      <th className="text-center px-2 py-2 font-display font-bold text-[10px] uppercase text-muted-foreground">
                        R
                      </th>
                      <th className="text-center px-2 py-2 font-display font-bold text-[10px] uppercase text-muted-foreground">
                        B
                      </th>
                      <th className="text-center px-2 py-2 font-display font-bold text-[10px] uppercase text-muted-foreground">
                        4s
                      </th>
                      <th className="text-center px-2 py-2 font-display font-bold text-[10px] uppercase text-muted-foreground">
                        6s
                      </th>
                      <th className="text-right px-3 py-2 font-display font-bold text-[10px] uppercase text-muted-foreground">
                        SR
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {BATTING_SCORECARD.map((b, i) => (
                      <tr
                        key={b.name}
                        data-ocid={`live_scores.batting_row.item.${i + 1}`}
                        className="border-b border-border/8 hover:bg-muted/5 transition-smooth"
                      >
                        <td className="px-3 py-2.5">
                          <p className="font-display font-bold text-foreground">
                            {b.name}
                          </p>
                          <p className="text-[9px] text-muted-foreground">
                            {b.status}
                          </p>
                        </td>
                        <td className="px-2 py-2.5 text-center font-mono font-bold text-foreground">
                          {b.runs}
                        </td>
                        <td className="px-2 py-2.5 text-center font-mono text-foreground/70">
                          {b.balls}
                        </td>
                        <td className="px-2 py-2.5 text-center font-mono text-accent">
                          {b.fours}
                        </td>
                        <td className="px-2 py-2.5 text-center font-mono text-primary">
                          {b.sixes}
                        </td>
                        <td className="px-3 py-2.5 text-right font-mono text-muted-foreground">
                          {b.sr}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="glass rounded-lg border border-border/10 px-4 py-2.5 text-[10px] text-muted-foreground font-mono">
                Extras: 10 (nb 2, wd 8) | Total: {match.innings[0]?.runs ?? 0}/
                {match.innings[0]?.wickets ?? 0} ({match.innings[0]?.overs ?? 0}{" "}
                ov)
              </div>
            </motion.div>
          )}

          {/* Bowling Scorecard */}
          {scorecardTab === "bowling" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              <p className="text-[10px] font-display font-bold uppercase tracking-widest text-muted-foreground mb-3">
                {match.team2Short} Bowling Figures
              </p>
              <div className="glass rounded-xl border border-border/10 overflow-hidden">
                <table
                  className="w-full text-xs"
                  data-ocid="live_scores.bowling_table"
                >
                  <thead>
                    <tr className="border-b border-border/15 bg-muted/15">
                      <th className="text-left px-3 py-2 font-display font-bold text-[10px] uppercase text-muted-foreground">
                        Bowler
                      </th>
                      <th className="text-center px-2 py-2 font-display font-bold text-[10px] uppercase text-muted-foreground">
                        O
                      </th>
                      <th className="text-center px-2 py-2 font-display font-bold text-[10px] uppercase text-muted-foreground">
                        R
                      </th>
                      <th className="text-center px-2 py-2 font-display font-bold text-[10px] uppercase text-muted-foreground">
                        W
                      </th>
                      <th className="text-right px-3 py-2 font-display font-bold text-[10px] uppercase text-muted-foreground">
                        ECO
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {BOWLING_SCORECARD.map((b, i) => (
                      <tr
                        key={b.name}
                        data-ocid={`live_scores.bowling_row.item.${i + 1}`}
                        className="border-b border-border/8 hover:bg-muted/5 transition-smooth"
                      >
                        <td className="px-3 py-2.5 font-display font-bold text-foreground">
                          {b.name}
                        </td>
                        <td className="px-2 py-2.5 text-center font-mono text-foreground/70">
                          {b.overs}
                        </td>
                        <td className="px-2 py-2.5 text-center font-mono text-foreground/70">
                          {b.runs}
                        </td>
                        <td className="px-2 py-2.5 text-center font-mono font-bold text-primary">
                          {b.wickets}
                        </td>
                        <td className="px-3 py-2.5 text-right font-mono text-muted-foreground">
                          {b.eco}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {/* Commentary in sheet */}
          {scorecardTab === "commentary" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="space-y-0 divide-y divide-border/8"
              data-ocid="live_scores.sheet_commentary_list"
            >
              {commentary.length === 0 ? (
                <div
                  className="py-10 text-center"
                  data-ocid="live_scores.sheet_commentary.empty_state"
                >
                  <p className="text-muted-foreground text-sm">
                    No commentary available
                  </p>
                </div>
              ) : (
                commentary.slice(0, 20).map((c, i) => (
                  <motion.div
                    key={`sheet-${c.ballNumber}-${i}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2, delay: i * 0.03 }}
                    data-ocid={`live_scores.sheet_commentary.item.${i + 1}`}
                    className={`flex gap-3 py-3 ${
                      c.isWicket
                        ? "bg-destructive/5 border-l-2 border-destructive/40 pl-2"
                        : ""
                    }`}
                  >
                    <span
                      className={`shrink-0 font-mono text-[10px] font-bold w-10 mt-0.5 ${
                        c.isWicket ? "text-destructive" : "text-primary"
                      }`}
                    >
                      {c.ballNumber}
                    </span>
                    <span
                      className={`shrink-0 size-5 rounded-full flex items-center justify-center text-[9px] font-black mt-0.5 ${
                        c.isWicket
                          ? "bg-destructive/20 text-destructive"
                          : c.runs >= 6
                            ? "bg-primary/20 text-primary"
                            : c.runs >= 4
                              ? "bg-accent/20 text-accent"
                              : c.runs === 0
                                ? "bg-muted/40 text-muted-foreground"
                                : "bg-foreground/10 text-foreground/70"
                      }`}
                    >
                      {c.isWicket ? "W" : c.runs}
                    </span>
                    <div className="flex-1 min-w-0">
                      {c.isWicket && (
                        <p className="text-xs font-display font-black text-destructive mb-0.5">
                          WICKET! {c.wicketInfo}
                        </p>
                      )}
                      <p className="text-xs text-foreground/75 leading-relaxed">
                        {c.text}
                      </p>
                    </div>
                  </motion.div>
                ))
              )}
            </motion.div>
          )}

          {/* Match info at bottom of sheet */}
          <div className="mt-6 pt-4 border-t border-border/10">
            <MatchInfoCard match={match} />
          </div>
        </div>
      </ScrollArea>
    </>
  );
}
