import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  ChevronRight,
  Flame,
  Radio,
  TrendingUp,
  Trophy,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { AdPlaceholder } from "../components/shared/AdPlaceholder";
import { CapTrackerCard } from "../components/shared/CapTrackerCard";
import { LiveScoreBadge } from "../components/shared/LiveScoreBadge";
import {
  MatchCardSkeleton,
  NewsCardSkeleton,
} from "../components/shared/LoadingSkeleton";
import { MatchCard } from "../components/shared/MatchCard";
import { NewsCard } from "../components/shared/NewsCard";
import { SectionHeader } from "../components/shared/SectionHeader";
import {
  useArticles,
  useMatches,
  useOrangeCap,
  usePointsTable,
  usePredictions,
  usePurpleCap,
} from "../hooks/useCricket";
import type { TeamStanding } from "../types/cricket";

// ─── Breaking News Ticker ────────────────────────────────────────────────────

const TICKER_HEADLINES = [
  "🏏 MI vs RR LIVE: MI need 21 off 13 — W. Sundar on fire with 32*",
  "📊 Points Table Update: MI jump to #1 after crushing win",
  "🔥 Virat Kohli reaches 600 runs in IPL 2025 season",
  "⚡ Jasprit Bumrah takes 150th IPL wicket — a legend!",
  "🗓️ Match 49: RCB vs KKR at Chinnaswamy today at 3:30 PM IST",
  "🏆 Rishabh Pant named as DC's most valuable player this season",
];

function NewsTicker() {
  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIdx((i) => (i + 1) % TICKER_HEADLINES.length);
        setVisible(true);
      }, 400);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className="bg-primary/10 border-y border-primary/20 px-4 py-2 flex items-center gap-3 overflow-hidden"
      data-ocid="home.news_ticker"
    >
      <div className="flex items-center gap-1.5 shrink-0">
        <span className="size-2 rounded-full bg-primary live-pulse" />
        <span className="text-[10px] font-display font-black text-primary uppercase tracking-widest">
          Breaking
        </span>
      </div>
      <div className="h-4 w-px bg-primary/30 shrink-0" />
      <AnimatePresence mode="wait">
        {visible && (
          <motion.p
            key={idx}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="text-xs font-body text-foreground/85 truncate min-w-0"
          >
            {TICKER_HEADLINES[idx]}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Live Match Count Badge ──────────────────────────────────────────────────

function LiveCountBadge({ count }: { count: number }) {
  if (count === 0) return null;
  return (
    <motion.span
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="inline-flex items-center gap-1.5 bg-primary/15 border border-primary/30 text-primary text-xs font-display font-black px-3 py-1 rounded-full"
      data-ocid="home.live_count_badge"
    >
      <span className="size-1.5 rounded-full bg-primary live-pulse" />
      {count} LIVE
    </motion.span>
  );
}

// ─── Hero Featured Match ─────────────────────────────────────────────────────

function HeroFeaturedMatch() {
  const { data: matches } = useMatches();
  const liveMatch = matches?.find((m) => m.status === "live");

  if (!liveMatch) return null;

  const team1Runs = liveMatch.innings[0];
  const team2Runs = liveMatch.innings[1];
  const target = team1Runs ? team1Runs.runs + 1 : null;
  const reqRuns = team2Runs && target ? target - team2Runs.runs : null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      data-ocid="home.hero_featured_match"
    >
      <div className="flex items-center justify-between mb-3">
        <SectionHeader title="Featured Live Match" className="mb-0" />
        <LiveCountBadge count={1} />
      </div>

      <div className="relative rounded-2xl overflow-hidden border border-primary/30 shadow-elevated card-hover">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/12 via-card/80 to-accent/8" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,oklch(0.68_0.18_38/0.08),transparent_60%)]" />

        <div className="relative p-5">
          {/* Match meta */}
          <div className="flex items-center justify-between mb-5">
            <span className="text-[11px] font-mono text-muted-foreground uppercase tracking-widest">
              IPL 2025 | MATCH {liveMatch.matchNumber ?? "–"}
            </span>
            <div className="flex items-center gap-2">
              <LiveScoreBadge />
            </div>
          </div>

          {/* Teams grid */}
          <div className="grid grid-cols-3 items-center gap-3 mb-5">
            {/* Team 1 */}
            <div className="text-center space-y-1">
              <div className="size-16 mx-auto rounded-full glass-elevated border border-primary/25 flex items-center justify-center shadow-accent">
                <span className="text-xl font-display font-black text-primary">
                  {liveMatch.team1Short[0]}
                </span>
              </div>
              <p className="font-display font-black text-2xl text-foreground tracking-tight">
                {liveMatch.team1Short}
              </p>
              <p className="text-[11px] text-muted-foreground font-body">
                Sanju Samson
              </p>
              {team1Runs && (
                <p className="text-sm font-mono font-bold text-foreground">
                  {team1Runs.runs}
                  <span className="text-muted-foreground text-xs font-normal">
                    /{team1Runs.wickets}
                  </span>
                  <span className="text-muted-foreground text-[10px] ml-1 font-normal">
                    ({team1Runs.overs})
                  </span>
                </p>
              )}
            </div>

            {/* VS + live score */}
            <div className="text-center space-y-2">
              <p className="text-2xl font-display font-black text-muted-foreground/60">
                VS
              </p>
              {team2Runs && (
                <div className="glass rounded-xl px-2 py-2 border border-primary/20">
                  <p className="text-sm font-mono font-bold text-primary">
                    {team2Runs.runs}/{team2Runs.wickets}
                    <span className="text-[10px] text-muted-foreground ml-1 font-normal">
                      ({team2Runs.overs} ov)
                    </span>
                  </p>
                  {target && (
                    <p className="text-[10px] text-muted-foreground mt-0.5">
                      Target: {target}
                    </p>
                  )}
                  {reqRuns !== null && reqRuns > 0 && (
                    <p className="text-[10px] text-primary/80 font-mono mt-0.5">
                      Need {reqRuns}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Team 2 */}
            <div className="text-center space-y-1">
              <div className="size-16 mx-auto rounded-full glass-elevated border border-accent/25 flex items-center justify-center">
                <span className="text-xl font-display font-black text-accent">
                  {liveMatch.team2Short[0]}
                </span>
              </div>
              <p className="font-display font-black text-2xl text-foreground tracking-tight">
                {liveMatch.team2Short}
              </p>
              <p className="text-[11px] text-muted-foreground font-body">
                Rohit Sharma
              </p>
              {team2Runs && (
                <p className="text-sm font-mono font-bold text-foreground opacity-60 text-[11px]">
                  Batting
                </p>
              )}
            </div>
          </div>

          {/* Current batters */}
          {liveMatch.currentBatters && (
            <div className="bg-muted/30 border border-border/15 rounded-xl px-4 py-2 mb-4 text-center">
              <p className="text-xs font-mono text-foreground/75">
                <span className="text-primary/60 mr-2">🏏</span>
                {liveMatch.currentBatters}
              </p>
              {liveMatch.currentBowler && (
                <p className="text-[10px] text-muted-foreground mt-0.5 font-mono">
                  Bowling: {liveMatch.currentBowler}
                </p>
              )}
            </div>
          )}

          {/* CTA buttons */}
          <div className="grid grid-cols-2 gap-2">
            <Link to="/live-scores" data-ocid="home.view_commentary_button">
              <Button
                variant="outline"
                className="w-full text-xs border-border/30 hover:border-primary/50 hover:text-primary transition-smooth h-9"
              >
                View Live Commentary
              </Button>
            </Link>
            <Link to="/live-scores" data-ocid="home.match_center_button">
              <Button className="w-full text-xs bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth h-9 font-display font-bold">
                Match Center <ChevronRight size={12} className="ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

// ─── Trending News Grid ──────────────────────────────────────────────────────

function TrendingNewsSection() {
  const { data: articles, isLoading } = useArticles();
  const trending = articles?.slice(0, 5);

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.1 }}
      data-ocid="home.trending_news_section"
    >
      <SectionHeader
        title="Latest News"
        action={
          <Link to="/news" data-ocid="home.all_news_link">
            <Button
              variant="ghost"
              size="sm"
              className="text-xs text-muted-foreground hover:text-primary gap-1 h-7"
            >
              View All <ArrowRight size={11} />
            </Button>
          </Link>
        }
      />

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {["n1", "n2", "n3", "n4"].map((k) => (
            <NewsCardSkeleton key={k} />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {/* Featured top 2 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {trending?.slice(0, 2).map((a, i) => (
              <NewsCard key={a.id} article={a} index={i} featured />
            ))}
          </div>
          {/* Remaining 3 as list cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {trending?.slice(2, 5).map((a, i) => (
              <NewsCard key={a.id} article={a} index={i + 2} />
            ))}
          </div>
        </div>
      )}
    </motion.section>
  );
}

// ─── IPL Stats Row (Cap Trackers) ────────────────────────────────────────────

function IplStatsRow() {
  const { data: orangeCap } = useOrangeCap();
  const { data: purpleCap } = usePurpleCap();

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.15 }}
      data-ocid="home.ipl_stats_section"
    >
      <SectionHeader
        title="IPL 2025 Stats"
        subtitle="Cap leaders this season"
        action={
          <Link to="/points-table" data-ocid="home.stats_more_link">
            <Button
              variant="ghost"
              size="sm"
              className="text-xs text-muted-foreground hover:text-primary gap-1 h-7"
            >
              Full Stats <ArrowRight size={11} />
            </Button>
          </Link>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Orange Cap */}
        <div data-ocid="home.orange_cap_card">
          <div className="flex items-center gap-2 mb-3">
            <div className="size-6 rounded-full bg-primary/20 flex items-center justify-center">
              <Flame size={12} className="text-primary" />
            </div>
            <p className="text-sm font-display font-bold text-foreground uppercase tracking-wide">
              🧡 Orange Cap
            </p>
            <span className="text-[9px] text-muted-foreground font-mono ml-auto">
              Top Run-Scorers
            </span>
          </div>
          <div className="space-y-2">
            {orangeCap?.slice(0, 3).map((p, i) => (
              <CapTrackerCard
                key={p.playerName}
                player={p}
                capType="orange"
                index={i}
              />
            ))}
          </div>
        </div>

        {/* Purple Cap */}
        <div data-ocid="home.purple_cap_card">
          <div className="flex items-center gap-2 mb-3">
            <div className="size-6 rounded-full bg-secondary/20 flex items-center justify-center">
              <Zap size={12} className="text-secondary" />
            </div>
            <p className="text-sm font-display font-bold text-foreground uppercase tracking-wide">
              💜 Purple Cap
            </p>
            <span className="text-[9px] text-muted-foreground font-mono ml-auto">
              Top Wicket-Takers
            </span>
          </div>
          <div className="space-y-2">
            {purpleCap?.slice(0, 3).map((p, i) => (
              <CapTrackerCard
                key={p.playerName}
                player={p}
                capType="purple"
                index={i}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}

// ─── Upcoming Matches ────────────────────────────────────────────────────────

function UpcomingMatchesSection() {
  const { data: scheduled, isLoading } = useMatches("scheduled");
  const navigate = useNavigate();

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.2 }}
      data-ocid="home.upcoming_matches_section"
    >
      <SectionHeader
        title="Upcoming Matches"
        action={
          <Link to="/schedule" data-ocid="home.full_schedule_link">
            <Button
              variant="ghost"
              size="sm"
              className="text-xs text-muted-foreground hover:text-primary gap-1 h-7"
            >
              Full Schedule <ArrowRight size={11} />
            </Button>
          </Link>
        }
      />

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <MatchCardSkeleton />
          <MatchCardSkeleton />
        </div>
      ) : scheduled && scheduled.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {scheduled.slice(0, 3).map((m, i) => (
            <MatchCard
              key={m.id}
              match={m}
              index={i}
              onClick={() => navigate({ to: "/live-scores" })}
            />
          ))}
        </div>
      ) : (
        <div
          className="glass rounded-xl p-8 text-center border border-border/10"
          data-ocid="home.upcoming_empty_state"
        >
          <p className="text-3xl mb-2">📅</p>
          <p className="text-sm font-display font-bold text-foreground">
            No upcoming matches scheduled
          </p>
        </div>
      )}
    </motion.section>
  );
}

// ─── Recent Results ──────────────────────────────────────────────────────────

function RecentResultsSection() {
  const { data: completed, isLoading } = useMatches("completed");

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.25 }}
      data-ocid="home.recent_results_section"
    >
      <SectionHeader
        title="Recent Results"
        subtitle="Last completed IPL matches"
      />

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <MatchCardSkeleton />
          <MatchCardSkeleton />
        </div>
      ) : completed && completed.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {completed.slice(0, 3).map((m, i) => (
            <MatchCard key={m.id} match={m} index={i} />
          ))}
        </div>
      ) : (
        <div
          className="glass rounded-xl p-8 text-center border border-border/10"
          data-ocid="home.results_empty_state"
        >
          <p className="text-3xl mb-2">🏆</p>
          <p className="text-sm font-display font-bold text-foreground">
            No results yet
          </p>
        </div>
      )}
    </motion.section>
  );
}

// ─── Predictions Preview ─────────────────────────────────────────────────────

function PredictionsPreviewSection() {
  const { data: predictions } = usePredictions();
  const { data: matches } = useMatches();
  const featured = predictions?.[0];
  const match = matches?.find((m) => m.id === featured?.matchId);

  if (!featured) return null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.3 }}
      data-ocid="home.predictions_preview_section"
    >
      <SectionHeader
        title="AI Predictions"
        subtitle="Win probability & expert picks"
        action={
          <Link to="/predictions" data-ocid="home.all_predictions_link">
            <Button
              variant="ghost"
              size="sm"
              className="text-xs text-muted-foreground hover:text-primary gap-1 h-7"
            >
              All Predictions <ArrowRight size={11} />
            </Button>
          </Link>
        }
      />

      <div
        className="glass rounded-2xl border border-secondary/20 overflow-hidden"
        data-ocid="home.prediction_card"
      >
        {/* Header bar */}
        <div className="px-5 py-4 border-b border-border/15 flex items-center justify-between bg-secondary/5">
          <div>
            {match && (
              <p className="text-[11px] font-mono text-muted-foreground mb-0.5">
                {match.team1Short} vs {match.team2Short} • Match{" "}
                {match.matchNumber}
              </p>
            )}
            <p className="font-display font-bold text-foreground text-sm">
              Predicted Winner:{" "}
              <span className="text-primary">{featured.predictedWinner}</span>
            </p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-display font-black gradient-text">
              {featured.winProbability}%
            </p>
            <p className="text-[9px] text-muted-foreground uppercase tracking-wide">
              Win Probability
            </p>
          </div>
        </div>

        {/* Win probability bar */}
        <div className="px-5 py-3 bg-muted/10">
          <div className="flex items-center justify-between text-[10px] text-muted-foreground mb-1.5">
            <span>{match?.team1Short ?? "Team 1"}</span>
            <span>{match?.team2Short ?? "Team 2"}</span>
          </div>
          <div className="h-2.5 rounded-full bg-muted/40 overflow-hidden">
            <motion.div
              className="h-full gradient-primary rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${featured.winProbability}%` }}
              transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* Key factors */}
        <div className="px-5 py-4">
          <h4 className="text-[10px] font-display font-bold uppercase tracking-widest text-muted-foreground mb-3 flex items-center gap-1.5">
            <Zap size={10} className="text-primary" /> Key Factors
          </h4>
          <ul className="space-y-1.5">
            {featured.keyFactors.slice(0, 3).map((f) => (
              <li
                key={f.slice(0, 25)}
                className="flex items-start gap-2 text-xs text-foreground/75"
              >
                <span className="size-1.5 rounded-full bg-primary/50 mt-1.5 shrink-0" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <div className="px-5 pb-4">
          <Link to="/predictions" data-ocid="home.predictions_cta_button">
            <Button
              className="w-full bg-secondary/15 border border-secondary/30 text-secondary hover:bg-secondary hover:text-secondary-foreground transition-smooth text-xs h-8"
              variant="outline"
            >
              <TrendingUp size={12} className="mr-1.5" />
              View Full Prediction & Expert Picks
            </Button>
          </Link>
        </div>
      </div>
    </motion.section>
  );
}

// ─── Points Table Mini Preview ───────────────────────────────────────────────

const FORM_COLORS: Record<string, string> = {
  W: "bg-primary/20 text-primary",
  L: "bg-destructive/20 text-destructive",
  N: "bg-muted/40 text-muted-foreground",
};

function PointsTablePreview() {
  const { data: standings } = usePointsTable();
  const top4 = standings?.slice(0, 4);

  if (!top4?.length) return null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.35 }}
      data-ocid="home.points_table_preview_section"
    >
      <SectionHeader
        title="Points Table"
        subtitle="Top 4 playoff contenders"
        action={
          <Link to="/points-table" data-ocid="home.full_table_link">
            <Button
              variant="ghost"
              size="sm"
              className="text-xs text-muted-foreground hover:text-primary gap-1 h-7"
            >
              Full Table <ArrowRight size={11} />
            </Button>
          </Link>
        }
      />

      <div className="glass rounded-xl border border-border/10 overflow-hidden">
        {/* Table header */}
        <div className="grid grid-cols-[auto_1fr_auto_auto_auto] gap-0 border-b border-border/20 bg-muted/20 px-4 py-2.5">
          <span className="text-[9px] font-display font-bold uppercase tracking-widest text-muted-foreground w-6">
            #
          </span>
          <span className="text-[9px] font-display font-bold uppercase tracking-widest text-muted-foreground">
            Team
          </span>
          <span className="text-[9px] font-display font-bold uppercase tracking-widest text-muted-foreground text-center w-10">
            Pts
          </span>
          <span className="text-[9px] font-display font-bold uppercase tracking-widest text-muted-foreground text-center w-16 hidden sm:block">
            NRR
          </span>
          <span className="text-[9px] font-display font-bold uppercase tracking-widest text-muted-foreground text-right w-20 hidden sm:block">
            Form
          </span>
        </div>

        {top4.map((team: TeamStanding, i: number) => (
          <div
            key={team.teamShortName}
            data-ocid={`home.standings_row.item.${i + 1}`}
            className="grid grid-cols-[auto_1fr_auto_auto_auto] gap-0 items-center px-4 py-3 border-b border-border/10 last:border-b-0 border-l-2 border-l-primary/50 hover:bg-muted/10 transition-smooth"
          >
            <span className="text-sm font-mono text-muted-foreground w-6">
              {team.rank}
            </span>
            <div className="flex items-center gap-2 min-w-0">
              <div className="size-7 rounded-full glass border border-border/20 flex items-center justify-center shrink-0">
                <span className="text-[10px] font-display font-black text-primary">
                  {team.teamShortName[0]}
                </span>
              </div>
              <div className="min-w-0">
                <p className="font-display font-bold text-sm text-foreground truncate leading-none">
                  {team.teamShortName}
                </p>
                <p className="text-[9px] text-muted-foreground truncate mt-0.5 hidden sm:block">
                  {team.teamName}
                </p>
              </div>
            </div>
            <span className="text-sm font-display font-black text-primary text-center w-10">
              {team.points}
            </span>
            <span className="text-xs font-mono text-muted-foreground text-center w-16 hidden sm:block">
              {team.nrr}
            </span>
            <div className="flex items-center gap-0.5 justify-end w-20 hidden sm:flex">
              {team.recentForm.slice(-3).map((f, j) => (
                <span
                  key={`${team.teamShortName}-form-${j}`}
                  className={`size-4 rounded-sm text-[8px] font-bold flex items-center justify-center ${FORM_COLORS[f] ?? "bg-muted/40 text-muted-foreground"}`}
                >
                  {f}
                </span>
              ))}
            </div>
          </div>
        ))}

        <div className="px-4 py-2 bg-muted/10 flex items-center gap-2 text-[10px] text-muted-foreground">
          <span className="inline-block w-3 h-px bg-primary rounded-full" />
          <span>Top 4 qualify for playoffs</span>
          <Link
            to="/points-table"
            className="ml-auto text-primary/70 hover:text-primary transition-smooth flex items-center gap-0.5"
            data-ocid="home.table_see_all_link"
          >
            See all 10 teams <ChevronRight size={10} />
          </Link>
        </div>
      </div>
    </motion.section>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const { data: matches } = useMatches();
  const liveCount = matches?.filter((m) => m.status === "live").length ?? 0;

  return (
    <div data-ocid="home.page">
      {/* Breaking News Ticker */}
      <NewsTicker />

      {/* Live ticker strip */}
      {liveCount > 0 && (
        <div className="bg-primary/5 border-b border-primary/10 px-4 py-1.5 flex items-center gap-2 overflow-x-auto scrollbar-thin">
          <Radio size={11} className="text-primary shrink-0 live-pulse" />
          <span className="text-[10px] font-mono text-primary shrink-0 font-bold">
            LIVE:
          </span>
          {matches
            ?.filter((m) => m.status === "live")
            .map((m) => (
              <Link
                key={m.id}
                to="/live-scores"
                className="text-[11px] text-foreground/80 font-mono whitespace-nowrap hover:text-primary transition-smooth shrink-0"
                data-ocid="home.live_ticker_item"
              >
                {m.team1Short}{" "}
                {m.innings[0]
                  ? `${m.innings[0].runs}/${m.innings[0].wickets}`
                  : "—"}{" "}
                | {m.team2Short}{" "}
                {m.innings[1]
                  ? `${m.innings[1].runs}/${m.innings[1].wickets} (${m.innings[1].overs} ov)`
                  : "yet to bat"}
              </Link>
            ))}
        </div>
      )}

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 space-y-10">
        {/* Top leaderboard ad */}
        <AdPlaceholder
          type="leaderboard"
          label="Dream11 — Play IPL Fantasy | Win ₹10 Crore"
        />

        {/* Hero Featured Match */}
        <HeroFeaturedMatch />

        {/* Trending News */}
        <TrendingNewsSection />

        {/* Ad between content */}
        <AdPlaceholder
          type="banner"
          label="MyTeam11 Fantasy — Play Free & Win Big"
        />

        {/* IPL Stats Row */}
        <IplStatsRow />

        {/* Upcoming Matches */}
        <UpcomingMatchesSection />

        {/* Recent Results */}
        <RecentResultsSection />

        {/* Ad */}
        <AdPlaceholder type="rectangle" label="Sponsor: Bet365 Cricket" />

        {/* Predictions Preview */}
        <PredictionsPreviewSection />

        {/* Points Table Mini Preview */}
        <PointsTablePreview />

        {/* Final CTA ad */}
        <AdPlaceholder
          type="banner"
          label="MPL Sports — Download Now & Win Prizes"
        />
      </div>
    </div>
  );
}
