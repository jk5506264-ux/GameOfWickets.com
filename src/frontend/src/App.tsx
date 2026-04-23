import {
  RouterProvider,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Route as rootRoute } from "./routes/__root";

// ─── Route definitions ─────────────────────────────────────────────────────

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => <IndexPage />,
});

import { Route as liveScoresRoute } from "./routes/live-scores";

const newsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/news",
  component: () => <IPLNewsPage />,
});

const articleRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/news/$articleId",
  component: () => <IPLArticlePage />,
});

const scheduleRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/schedule",
  component: () => <SchedulePage />,
});

const pointsTableRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/points-table",
  component: () => <PointsTablePage />,
});

const predictionsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/predictions",
  component: () => <PredictionsPage />,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  liveScoresRoute,
  newsRoute,
  articleRoute,
  scheduleRoute,
  pointsTableRoute,
  predictionsRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

import { NewsPage as IPLNewsPage } from "./routes/news";
import { ArticleDetailPage as IPLArticlePage } from "./routes/news.$articleId";

// ─── Page stubs (to be replaced by page tasks) ─────────────────────────────

import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ArrowRight, TrendingUp, Trophy, Zap } from "lucide-react";
import { motion } from "motion/react";
import { Layout } from "./components/layout/Layout";
import { AdPlaceholder } from "./components/shared/AdPlaceholder";
import { CapTrackerCard } from "./components/shared/CapTrackerCard";
import { LiveScoreBadge } from "./components/shared/LiveScoreBadge";
import {
  MatchCardSkeleton,
  NewsCardSkeleton,
} from "./components/shared/LoadingSkeleton";
import { MatchCard } from "./components/shared/MatchCard";
import { NewsCard } from "./components/shared/NewsCard";
import { SectionHeader } from "./components/shared/SectionHeader";
import {
  useArticles,
  useMatches,
  useOrangeCap,
  usePredictions,
  usePurpleCap,
} from "./hooks/useCricket";
import { useCommentary, useMatch, usePointsTable } from "./hooks/useCricket";
import HomePage from "./routes/index";
import SchedulePage from "./routes/schedule";
import type { TeamStanding } from "./types/cricket";

// HOME PAGE — delegated to routes/index.tsx
function IndexPage() {
  return <HomePage />;
}

// POINTS TABLE PAGE
function PointsTablePage() {
  const { data: standings, isLoading } = usePointsTable();
  const { data: orangeCap } = useOrangeCap();
  const { data: purpleCap } = usePurpleCap();

  const formColors: Record<string, string> = {
    W: "bg-primary/20 text-primary",
    L: "bg-destructive/20 text-destructive",
    N: "bg-muted/40 text-muted-foreground",
  };

  return (
    <div
      className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 space-y-10"
      data-ocid="points_table.page"
    >
      <SectionHeader
        title="IPL 2025 Points Table"
        subtitle="Live standings & NRR"
      />

      {isLoading ? (
        <div className="space-y-2">
          {["t1", "t2", "t3", "t4", "t5", "t6", "t7", "t8", "t9", "t10"].map(
            (k) => (
              <div
                key={k}
                className="h-12 rounded-lg bg-muted/20 animate-pulse"
              />
            ),
          )}
        </div>
      ) : (
        <div
          className="glass rounded-xl border border-border/10 overflow-hidden"
          data-ocid="points_table.table"
        >
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/20 bg-muted/20">
                  <th className="text-left px-4 py-3 text-[10px] font-display font-bold uppercase tracking-wider text-muted-foreground w-8">
                    #
                  </th>
                  <th className="text-left px-4 py-3 text-[10px] font-display font-bold uppercase tracking-wider text-muted-foreground">
                    Team
                  </th>
                  <th className="text-center px-3 py-3 text-[10px] font-display font-bold uppercase tracking-wider text-muted-foreground">
                    M
                  </th>
                  <th className="text-center px-3 py-3 text-[10px] font-display font-bold uppercase tracking-wider text-muted-foreground">
                    W
                  </th>
                  <th className="text-center px-3 py-3 text-[10px] font-display font-bold uppercase tracking-wider text-muted-foreground">
                    L
                  </th>
                  <th className="text-center px-3 py-3 text-[10px] font-display font-bold uppercase tracking-wider text-muted-foreground hidden md:table-cell">
                    NRR
                  </th>
                  <th className="text-center px-3 py-3 text-[10px] font-display font-bold uppercase tracking-wider text-muted-foreground">
                    Pts
                  </th>
                  <th className="text-center px-3 py-3 text-[10px] font-display font-bold uppercase tracking-wider text-muted-foreground hidden sm:table-cell">
                    Form
                  </th>
                </tr>
              </thead>
              <tbody>
                {standings?.map((team: TeamStanding, i: number) => (
                  <tr
                    key={team.teamShortName}
                    data-ocid={`points_table.row.item.${i + 1}`}
                    className={`border-b border-border/10 transition-smooth hover:bg-muted/10 ${i < 4 ? "border-l-2 border-l-primary/60" : ""}`}
                  >
                    <td className="px-4 py-3 text-sm font-mono text-muted-foreground">
                      {team.rank}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="size-7 rounded-full glass border border-border/20 flex items-center justify-center shrink-0">
                          <span className="text-[10px] font-display font-black text-primary">
                            {team.teamShortName[0]}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <p className="font-display font-bold text-sm text-foreground truncate">
                            {team.teamShortName}
                          </p>
                          <p className="text-[10px] text-muted-foreground hidden md:block truncate">
                            {team.teamName}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-center text-sm font-mono text-foreground/70">
                      {team.matches}
                    </td>
                    <td className="px-3 py-3 text-center text-sm font-mono text-foreground/70">
                      {team.wins}
                    </td>
                    <td className="px-3 py-3 text-center text-sm font-mono text-foreground/70">
                      {team.losses}
                    </td>
                    <td className="px-3 py-3 text-center text-sm font-mono text-muted-foreground hidden md:table-cell">
                      {team.nrr}
                    </td>
                    <td className="px-3 py-3 text-center">
                      <span className="text-sm font-display font-black text-primary">
                        {team.points}
                      </span>
                    </td>
                    <td className="px-3 py-3 hidden sm:table-cell">
                      <div className="flex items-center gap-0.5 justify-center">
                        {team.recentForm.map((f, j) => (
                          <span
                            key={`form-${team.teamShortName}-${j}`}
                            className={`size-4 rounded-sm text-[9px] font-bold flex items-center justify-center ${formColors[f] ?? "bg-muted/40 text-muted-foreground"}`}
                          >
                            {f}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-4 py-2 border-t border-border/10 flex items-center gap-3 text-[10px] text-muted-foreground">
            <span className="inline-block w-3 h-0.5 bg-primary rounded-full" />
            <span>Top 4 qualify for playoffs</span>
          </div>
        </div>
      )}

      {/* Cap trackers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div data-ocid="points_table.orange_cap_section">
          <SectionHeader title="🧡 Orange Cap" subtitle="Top run-scorers" />
          <div className="space-y-2">
            {orangeCap?.map((p, i) => (
              <CapTrackerCard
                key={p.playerName}
                player={p}
                capType="orange"
                index={i}
              />
            ))}
          </div>
        </div>
        <div data-ocid="points_table.purple_cap_section">
          <SectionHeader title="💜 Purple Cap" subtitle="Top wicket-takers" />
          <div className="space-y-2">
            {purpleCap?.map((p, i) => (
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
    </div>
  );
}

// PREDICTIONS PAGE
function PredictionsPage() {
  const { data: predictions, isLoading } = usePredictions();
  const { data: matches } = useMatches();

  const getMatch = (matchId: string) => matches?.find((m) => m.id === matchId);

  return (
    <div
      className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 space-y-8"
      data-ocid="predictions.page"
    >
      <SectionHeader
        title="AI Predictions & Expert Tips"
        subtitle="Win probability, key factors & expert picks for IPL 2025"
      />
      <AdPlaceholder type="leaderboard" label="MyTeam11 Fantasy — Play Now" />

      {isLoading ? (
        <div className="space-y-4">
          {["ps1", "ps2"].map((k) => (
            <div
              key={k}
              className="h-48 rounded-xl bg-muted/20 animate-pulse"
            />
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          {predictions?.map((pred, i) => {
            const match = getMatch(pred.matchId);
            return (
              <motion.div
                key={pred.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                data-ocid={`predictions.card.item.${i + 1}`}
                className="glass rounded-xl border border-border/15 overflow-hidden"
              >
                {/* Match header */}
                <div className="px-5 py-4 border-b border-border/15 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-mono text-muted-foreground">
                      {match
                        ? `${match.team1Short} vs ${match.team2Short} • Match ${match.matchNumber}`
                        : pred.matchId}
                    </p>
                    <p className="font-display font-bold text-foreground mt-0.5">
                      Predicted Winner:{" "}
                      <span className="text-primary">
                        {pred.predictedWinner}
                      </span>
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-display font-black gradient-text">
                      {pred.winProbability}%
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      Win probability
                    </p>
                  </div>
                </div>

                {/* Win probability bar */}
                <div className="px-5 py-3 bg-muted/10">
                  <div className="h-2 rounded-full bg-muted/40 overflow-hidden">
                    <div
                      className="h-full gradient-primary rounded-full transition-smooth"
                      style={{ width: `${pred.winProbability}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-0 divide-y md:divide-y-0 md:divide-x divide-border/15">
                  {/* Key factors */}
                  <div className="px-5 py-4">
                    <h4 className="text-xs font-display font-bold uppercase tracking-widest text-muted-foreground mb-3 flex items-center gap-1.5">
                      <Zap size={11} className="text-primary" /> Key Factors
                    </h4>
                    <ul className="space-y-2">
                      {pred.keyFactors.map((f) => (
                        <li
                          key={f.slice(0, 30)}
                          className="flex items-start gap-2 text-xs text-foreground/75"
                        >
                          <span className="size-1.5 rounded-full bg-primary/60 mt-1.5 shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {/* Expert picks */}
                  <div className="px-5 py-4">
                    <h4 className="text-xs font-display font-bold uppercase tracking-widest text-muted-foreground mb-3 flex items-center gap-1.5">
                      <Trophy size={11} className="text-secondary" /> Expert
                      Picks
                    </h4>
                    <div className="space-y-3">
                      {pred.expertPicks.map((ep, j) => (
                        <div
                          key={ep.expertName}
                          data-ocid={`predictions.expert_pick.item.${j + 1}`}
                          className="border-l-2 border-accent/30 pl-3"
                        >
                          <div className="flex items-center justify-between mb-0.5">
                            <p className="text-xs font-display font-bold text-foreground">
                              {ep.expertName}
                            </p>
                            <span className="text-[10px] font-mono text-primary bg-primary/10 px-1.5 py-0.5 rounded-full">
                              {ep.pickedTeam}
                            </span>
                          </div>
                          <p className="text-[11px] text-foreground/60 leading-relaxed">
                            {ep.reasoning}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      <div className="glass rounded-xl p-6 border border-secondary/20 text-center">
        <p className="text-3xl mb-3">💡</p>
        <h3 className="font-display font-bold text-foreground text-lg">
          Fantasy Tips Coming Soon
        </h3>
        <p className="text-sm text-muted-foreground mt-2 max-w-md mx-auto">
          Get AI-powered dream team suggestions, player form analysis, and pitch
          reports — updated before every match.
        </p>
        <Button
          className="mt-4 bg-secondary/20 border border-secondary/30 text-secondary hover:bg-secondary hover:text-secondary-foreground transition-smooth"
          variant="outline"
          data-ocid="predictions.fantasy_tips_cta"
        >
          <TrendingUp size={14} className="mr-2" /> Get Fantasy Tips
        </Button>
      </div>
    </div>
  );
}

// ─── App ────────────────────────────────────────────────────────────────────

export default function App() {
  return <RouterProvider router={router} />;
}
