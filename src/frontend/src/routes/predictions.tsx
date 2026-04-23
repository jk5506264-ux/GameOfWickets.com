import { AdPlaceholder } from "@/components/shared/AdPlaceholder";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useMatches, usePredictions } from "@/hooks/useCricket";
import {
  BarChart2,
  CheckCircle,
  Target,
  TrendingUp,
  Trophy,
  Users,
  XCircle,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

// ─── Types ────────────────────────────────────────────────────────────────────

interface PollTeam {
  id: string;
  name: string;
  short: string;
  color: string;
  votes: number;
}

interface PastPrediction {
  match: string;
  predicted: string;
  actual: string;
  correct: boolean;
  date: string;
}

// ─── Sample Data ─────────────────────────────────────────────────────────────

const POLL_TEAMS: PollTeam[] = [
  {
    id: "MI",
    name: "Mumbai Indians",
    short: "MI",
    color: "oklch(0.55 0.18 240)",
    votes: 3420,
  },
  {
    id: "CSK",
    name: "Chennai Super Kings",
    short: "CSK",
    color: "oklch(0.78 0.16 75)",
    votes: 2980,
  },
  {
    id: "RCB",
    name: "Royal Challengers Bengaluru",
    short: "RCB",
    color: "oklch(0.58 0.22 22)",
    votes: 2640,
  },
  {
    id: "RR",
    name: "Rajasthan Royals",
    short: "RR",
    color: "oklch(0.55 0.15 330)",
    votes: 1820,
  },
  {
    id: "KKR",
    name: "Kolkata Knight Riders",
    short: "KKR",
    color: "oklch(0.45 0.12 305)",
    votes: 1560,
  },
  {
    id: "SRH",
    name: "Sunrisers Hyderabad",
    short: "SRH",
    color: "oklch(0.65 0.18 38)",
    votes: 1240,
  },
  {
    id: "GT",
    name: "Gujarat Titans",
    short: "GT",
    color: "oklch(0.50 0.12 195)",
    votes: 980,
  },
  {
    id: "PBKS",
    name: "Punjab Kings",
    short: "PBKS",
    color: "oklch(0.60 0.18 22)",
    votes: 760,
  },
  {
    id: "DC",
    name: "Delhi Capitals",
    short: "DC",
    color: "oklch(0.55 0.15 255)",
    votes: 680,
  },
  {
    id: "LSG",
    name: "Lucknow Super Giants",
    short: "LSG",
    color: "oklch(0.60 0.15 155)",
    votes: 520,
  },
];

const PAST_PREDICTIONS: PastPrediction[] = [
  {
    match: "CSK vs DC | Match 47",
    predicted: "CSK",
    actual: "CSK",
    correct: true,
    date: "Apr 22",
  },
  {
    match: "MI vs RR | Match 46",
    predicted: "MI",
    actual: "MI",
    correct: true,
    date: "Apr 21",
  },
  {
    match: "SRH vs KKR | Match 45",
    predicted: "KKR",
    actual: "SRH",
    correct: false,
    date: "Apr 20",
  },
  {
    match: "GT vs PBKS | Match 44",
    predicted: "GT",
    actual: "GT",
    correct: true,
    date: "Apr 19",
  },
  {
    match: "RCB vs LSG | Match 43",
    predicted: "RCB",
    actual: "LSG",
    correct: false,
    date: "Apr 18",
  },
  {
    match: "MI vs CSK | Match 42",
    predicted: "CSK",
    actual: "MI",
    correct: false,
    date: "Apr 17",
  },
  {
    match: "RR vs DC | Match 41",
    predicted: "RR",
    actual: "RR",
    correct: true,
    date: "Apr 16",
  },
  {
    match: "KKR vs SRH | Match 40",
    predicted: "KKR",
    actual: "KKR",
    correct: true,
    date: "Apr 15",
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

interface WinProbabilityChartProps {
  team1: string;
  team2: string;
  team1Prob: number;
}

function WinProbabilityChart({
  team1,
  team2,
  team1Prob,
}: WinProbabilityChartProps) {
  const data = [
    { name: team1, value: team1Prob },
    { name: team2, value: 100 - team1Prob },
  ];
  const COLORS = ["oklch(0.68 0.18 38)", "oklch(0.72 0.15 265)"];

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-48 h-48">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={52}
              outerRadius={70}
              paddingAngle={3}
              dataKey="value"
              startAngle={90}
              endAngle={-270}
            >
              {data.map((entry) => (
                <Cell
                  key={`cell-${entry.name}`}
                  fill={COLORS[data.indexOf(entry)]}
                  stroke="transparent"
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                background: "oklch(0.16 0 0)",
                border: "1px solid oklch(0.26 0 0)",
                borderRadius: "8px",
                fontSize: "12px",
              }}
              formatter={(value: number) => [`${value}%`, "Win Probability"]}
            />
          </PieChart>
        </ResponsiveContainer>
        {/* Center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-2xl font-display font-black text-foreground">
            {team1Prob}%
          </p>
          <p className="text-[10px] text-muted-foreground font-mono">{team1}</p>
        </div>
      </div>
      {/* Legend */}
      <div className="flex items-center gap-5 mt-2">
        {data.map((d, i) => (
          <div key={d.name} className="flex items-center gap-1.5">
            <span
              className="size-2.5 rounded-full"
              style={{ background: COLORS[i] }}
            />
            <span className="text-xs text-muted-foreground">{d.name}</span>
            <span className="text-xs font-mono font-bold text-foreground">
              {d.value}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface ProbBarProps {
  team: string;
  prob: number;
  color: string;
  index: number;
}

function ProbBar({ team, prob, color, index }: ProbBarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      className="flex items-center gap-3"
    >
      <span className="text-xs font-display font-bold text-foreground w-10 shrink-0">
        {team}
      </span>
      <div className="flex-1 h-2.5 rounded-full bg-muted/40 overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: color }}
          initial={{ width: 0 }}
          whileInView={{ width: `${prob}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
        />
      </div>
      <span className="text-xs font-mono font-bold text-foreground w-9 text-right shrink-0">
        {prob}%
      </span>
    </motion.div>
  );
}

// ─── Poll Widget ──────────────────────────────────────────────────────────────

function IPLPollWidget() {
  const [teams, setTeams] = useState<PollTeam[]>(POLL_TEAMS);
  const [voted, setVoted] = useState<string | null>(null);
  const [showResults, setShowResults] = useState(false);

  const totalVotes = teams.reduce((sum, t) => sum + t.votes, 0);

  function handleVote(teamId: string) {
    if (voted) return;
    setTeams((prev) =>
      prev.map((t) => (t.id === teamId ? { ...t, votes: t.votes + 1 } : t)),
    );
    setVoted(teamId);
    setShowResults(true);
  }

  const sortedTeams = [...teams].sort((a, b) => b.votes - a.votes);

  return (
    <div
      className="glass rounded-2xl border border-border/20 overflow-hidden"
      data-ocid="predictions.poll_widget"
    >
      <div className="px-5 py-4 border-b border-border/15 bg-muted/10">
        <div className="flex items-center gap-2 mb-1">
          <Users size={14} className="text-primary" />
          <span className="text-[10px] font-display font-bold uppercase tracking-widest text-primary">
            Fan Poll
          </span>
        </div>
        <h3 className="font-display font-black text-lg text-foreground">
          Who will win IPL 2025?
        </h3>
        <p className="text-xs text-muted-foreground mt-0.5">
          {totalVotes.toLocaleString()} votes cast
          {voted && (
            <span className="text-primary ml-2">• Your vote counted!</span>
          )}
        </p>
      </div>

      <div className="p-5 space-y-2">
        {showResults ? (
          <AnimatePresence>
            {sortedTeams.map((team, i) => {
              const pct = Math.round((team.votes / totalVotes) * 100);
              const isVoted = team.id === voted;
              return (
                <motion.div
                  key={team.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  data-ocid={`predictions.poll.item.${i + 1}`}
                  className={`relative rounded-lg overflow-hidden border transition-smooth ${
                    isVoted
                      ? "border-primary/40 bg-primary/5"
                      : "border-border/10 bg-transparent"
                  }`}
                >
                  {/* Background bar */}
                  <motion.div
                    className="absolute inset-y-0 left-0 rounded-lg opacity-10"
                    style={{ background: team.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{
                      duration: 0.7,
                      ease: "easeOut",
                      delay: i * 0.05,
                    }}
                  />
                  <div className="relative flex items-center justify-between px-3 py-2.5">
                    <div className="flex items-center gap-2">
                      <span
                        className="size-6 rounded-full flex items-center justify-center text-[10px] font-display font-black border border-border/20"
                        style={{
                          background: `${team.color}22`,
                          color: team.color,
                        }}
                      >
                        {team.short.slice(0, 2)}
                      </span>
                      <span
                        className={`text-sm font-display font-bold ${isVoted ? "text-primary" : "text-foreground"}`}
                      >
                        {team.short}
                      </span>
                      {isVoted && (
                        <span className="text-[9px] text-primary font-mono">
                          YOUR PICK
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-muted-foreground">
                        {team.votes.toLocaleString()}
                      </span>
                      <span className="text-sm font-display font-black text-foreground w-9 text-right">
                        {pct}%
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            {teams.map((team, i) => (
              <motion.button
                key={team.id}
                onClick={() => handleVote(team.id)}
                data-ocid={`predictions.poll.vote_button.${i + 1}`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2.5 p-2.5 rounded-lg border border-border/15 glass hover:border-primary/30 hover:bg-primary/5 transition-smooth cursor-pointer text-left"
              >
                <span
                  className="size-7 rounded-full flex items-center justify-center text-[10px] font-display font-black border border-border/20 shrink-0"
                  style={{ background: `${team.color}22`, color: team.color }}
                >
                  {team.short.slice(0, 2)}
                </span>
                <span className="text-xs font-display font-bold text-foreground truncate">
                  {team.short}
                </span>
              </motion.button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Accuracy Tracker ─────────────────────────────────────────────────────────

function AccuracyTracker() {
  const correct = PAST_PREDICTIONS.filter((p) => p.correct).length;
  const total = PAST_PREDICTIONS.length;
  const accuracy = Math.round((correct / total) * 100);

  return (
    <div
      className="glass rounded-2xl border border-border/20 overflow-hidden"
      data-ocid="predictions.accuracy_tracker"
    >
      <div className="px-5 py-4 border-b border-border/15 bg-muted/10">
        <div className="flex items-center gap-2 mb-1">
          <Target size={14} className="text-accent" />
          <span className="text-[10px] font-display font-bold uppercase tracking-widest text-accent">
            AI Accuracy
          </span>
        </div>
        <div className="flex items-end gap-3">
          <h3 className="font-display font-black text-2xl text-foreground">
            {accuracy}%
          </h3>
          <p className="text-xs text-muted-foreground pb-0.5">
            {correct}/{total} predictions correct
          </p>
        </div>
        <div className="mt-2 h-1.5 rounded-full bg-muted/40 overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-accent"
            initial={{ width: 0 }}
            whileInView={{ width: `${accuracy}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>
      </div>

      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border/15 bg-muted/10">
              <th className="text-left px-4 py-2.5 text-[10px] font-display font-bold uppercase tracking-wider text-muted-foreground">
                Match
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-display font-bold uppercase tracking-wider text-muted-foreground">
                Predicted
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-display font-bold uppercase tracking-wider text-muted-foreground">
                Actual
              </th>
              <th className="text-center px-3 py-2.5 text-[10px] font-display font-bold uppercase tracking-wider text-muted-foreground">
                Result
              </th>
              <th className="text-right px-4 py-2.5 text-[10px] font-display font-bold uppercase tracking-wider text-muted-foreground hidden sm:table-cell">
                Date
              </th>
            </tr>
          </thead>
          <tbody>
            {PAST_PREDICTIONS.map((pred, i) => (
              <motion.tr
                key={`${pred.match}-${i}`}
                data-ocid={`predictions.accuracy.item.${i + 1}`}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="border-b border-border/10 hover:bg-muted/10 transition-smooth"
              >
                <td className="px-4 py-3 text-xs text-foreground/80 min-w-0">
                  <span className="block truncate max-w-[160px]">
                    {pred.match}
                  </span>
                </td>
                <td className="px-3 py-3 text-center">
                  <span className="text-xs font-display font-bold text-foreground/80">
                    {pred.predicted}
                  </span>
                </td>
                <td className="px-3 py-3 text-center">
                  <span className="text-xs font-display font-bold text-foreground">
                    {pred.actual}
                  </span>
                </td>
                <td className="px-3 py-3 text-center">
                  {pred.correct ? (
                    <div className="flex items-center justify-center gap-1">
                      <CheckCircle size={14} className="text-emerald-400" />
                      <span className="text-[10px] font-mono text-emerald-400 hidden sm:inline">
                        Correct
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-1">
                      <XCircle size={14} className="text-destructive/80" />
                      <span className="text-[10px] font-mono text-destructive/80 hidden sm:inline">
                        Wrong
                      </span>
                    </div>
                  )}
                </td>
                <td className="px-4 py-3 text-right text-xs font-mono text-muted-foreground hidden sm:table-cell">
                  {pred.date}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function PredictionsPage() {
  const { data: predictions, isLoading } = usePredictions();
  const { data: matches } = useMatches();

  const featuredPred = predictions?.[0];
  const featuredMatch = matches?.find((m) => m.id === featuredPred?.matchId);
  const remainingPreds = predictions?.slice(1) ?? [];
  const upcomingMatches =
    matches?.filter((m) => m.status === "scheduled") ?? [];

  // Build mock upcoming match predictions (combining from data)
  const upcomingPredData = upcomingMatches.map((m, i) => ({
    match: m,
    team1Prob: 45 + ((i * 11) % 30),
    team2Prob: 55 - ((i * 11) % 30),
  }));

  return (
    <div
      className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 space-y-10"
      data-ocid="predictions.page"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <SectionHeader
          title="Match Predictions"
          subtitle="IPL 2025 — AI-powered win probability, expert picks & fan polls"
        />
      </motion.div>

      <AdPlaceholder
        type="leaderboard"
        label="Dream11 Fantasy — Build Your Team Now"
        className="mb-2"
      />

      {/* ── Featured Prediction ─────────────────────────────────────────── */}
      {isLoading ? (
        <div
          className="h-80 rounded-2xl bg-muted/20 animate-pulse"
          data-ocid="predictions.featured.loading_state"
        />
      ) : featuredPred && featuredMatch ? (
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          data-ocid="predictions.featured_card"
        >
          <SectionHeader
            title="Featured Prediction"
            subtitle={`${featuredMatch.team1Short} vs ${featuredMatch.team2Short} • Match ${featuredMatch.matchNumber}`}
          />
          <div className="relative rounded-2xl overflow-hidden border border-primary/20 shadow-elevated glass">
            {/* Gradient bg */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-accent/8 pointer-events-none" />

            <div className="relative grid grid-cols-1 lg:grid-cols-5 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-border/15">
              {/* Left: Chart */}
              <div
                className="lg:col-span-2 px-6 py-8 flex flex-col items-center justify-center"
                data-ocid="predictions.featured.chart"
              >
                <p className="text-xs font-display font-bold uppercase tracking-widest text-muted-foreground mb-4">
                  Win Probability
                </p>
                <WinProbabilityChart
                  team1={featuredMatch.team1Short}
                  team2={featuredMatch.team2Short}
                  team1Prob={featuredPred.winProbability}
                />
                <div className="mt-4 text-center">
                  <p className="text-xs text-muted-foreground">
                    Predicted Winner
                  </p>
                  <p className="font-display font-black text-xl text-primary mt-0.5">
                    {featuredPred.predictedWinner}
                  </p>
                </div>
              </div>

              {/* Right: Factors + Experts */}
              <div className="lg:col-span-3 divide-y divide-border/15">
                {/* Key Factors */}
                <div
                  className="px-6 py-5"
                  data-ocid="predictions.featured.key_factors"
                >
                  <h4 className="text-xs font-display font-bold uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-1.5">
                    <Zap size={11} className="text-primary" /> Key Factors
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {featuredPred.keyFactors.map((factor) => (
                      <motion.div
                        key={factor.slice(0, 40)}
                        initial={{ opacity: 0, x: 8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex items-start gap-2.5 glass rounded-lg p-2.5 border border-border/10"
                      >
                        <span className="size-1.5 rounded-full bg-primary/70 mt-1.5 shrink-0" />
                        <span className="text-xs text-foreground/75 leading-relaxed">
                          {factor}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Expert Picks */}
                <div
                  className="px-6 py-5"
                  data-ocid="predictions.featured.expert_picks"
                >
                  <h4 className="text-xs font-display font-bold uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-1.5">
                    <Trophy size={11} className="text-secondary" /> Expert Picks
                  </h4>
                  <div className="space-y-3">
                    {featuredPred.expertPicks.map((ep, j) => (
                      <motion.div
                        key={ep.expertName}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + j * 0.08 }}
                        data-ocid={`predictions.expert.item.${j + 1}`}
                        className="flex gap-3 items-start"
                      >
                        {/* Expert avatar placeholder */}
                        <div className="size-9 rounded-full glass border border-border/20 flex items-center justify-center shrink-0 bg-secondary/10">
                          <span className="text-[10px] font-display font-black text-secondary">
                            {ep.expertName
                              .split(" ")
                              .map((n) => n[0])
                              .join("")
                              .slice(0, 2)}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                            <span className="text-xs font-display font-bold text-foreground">
                              {ep.expertName}
                            </span>
                            <span className="text-[9px] text-muted-foreground">
                              Cricket Analyst
                            </span>
                            <Badge
                              variant="outline"
                              className="text-[9px] h-4 px-1.5 font-mono border-primary/30 text-primary bg-primary/8 ml-auto"
                            >
                              {ep.pickedTeam}
                            </Badge>
                          </div>
                          <p className="text-[11px] text-foreground/60 leading-relaxed">
                            {ep.reasoning}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      ) : null}

      {/* ── Upcoming Match Predictions Grid ──────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        data-ocid="predictions.upcoming_section"
      >
        <SectionHeader
          title="All Upcoming Match Predictions"
          subtitle="Win probability for every scheduled match"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {upcomingPredData.map((item, i) => (
            <motion.div
              key={item.match.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              data-ocid={`predictions.upcoming.item.${i + 1}`}
              className="glass rounded-xl border border-border/15 p-4 hover:border-primary/20 transition-smooth"
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-xs font-mono text-muted-foreground">
                    Match {item.match.matchNumber} • {item.match.date}
                  </p>
                  <p className="font-display font-bold text-sm text-foreground mt-0.5">
                    {item.match.team1Short} vs {item.match.team2Short}
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    {item.match.venue.split(",")[0]}
                  </p>
                </div>
                <Badge
                  variant="outline"
                  className="text-[10px] border-accent/30 text-accent bg-accent/8 font-mono"
                >
                  {item.match.time}
                </Badge>
              </div>
              <div className="space-y-2">
                <ProbBar
                  team={item.match.team1Short}
                  prob={item.team1Prob}
                  color="oklch(0.68 0.18 38)"
                  index={0}
                />
                <ProbBar
                  team={item.match.team2Short}
                  prob={item.team2Prob}
                  color="oklch(0.72 0.15 265)"
                  index={1}
                />
              </div>
              <div className="mt-3 pt-3 border-t border-border/10 flex items-center justify-between">
                <span className="text-[10px] text-muted-foreground">
                  Predicted winner
                </span>
                <span className="text-xs font-display font-bold text-primary">
                  {item.team1Prob >= item.team2Prob
                    ? item.match.team1Short
                    : item.match.team2Short}
                </span>
              </div>
            </motion.div>
          ))}

          {/* Remaining predictions from sample data */}
          {remainingPreds.map((pred, i) => {
            const m = matches?.find((x) => x.id === pred.matchId);
            if (!m) return null;
            return (
              <motion.div
                key={pred.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i + upcomingPredData.length) * 0.08 }}
                data-ocid={`predictions.upcoming.item.${i + upcomingPredData.length + 1}`}
                className="glass rounded-xl border border-border/15 p-4 hover:border-primary/20 transition-smooth"
              >
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-xs font-mono text-muted-foreground">
                      Match {m.matchNumber} • {m.date}
                    </p>
                    <p className="font-display font-bold text-sm text-foreground mt-0.5">
                      {m.team1Short} vs {m.team2Short}
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      {m.venue.split(",")[0]}
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className="text-[10px] border-accent/30 text-accent bg-accent/8 font-mono"
                  >
                    {m.time}
                  </Badge>
                </div>
                <div className="space-y-2">
                  <ProbBar
                    team={m.team1Short}
                    prob={pred.winProbability}
                    color="oklch(0.68 0.18 38)"
                    index={0}
                  />
                  <ProbBar
                    team={m.team2Short}
                    prob={100 - pred.winProbability}
                    color="oklch(0.72 0.15 265)"
                    index={1}
                  />
                </div>
                <div className="mt-3 pt-3 border-t border-border/10 flex items-center justify-between">
                  <span className="text-[10px] text-muted-foreground">
                    Predicted winner
                  </span>
                  <span className="text-xs font-display font-bold text-primary">
                    {pred.predictedWinner}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* ── Poll + Accuracy side-by-side ───────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <IPLPollWidget />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.1 }}
        >
          <AccuracyTracker />
        </motion.div>
      </div>

      {/* ── Fantasy Tips CTA ──────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="relative glass rounded-2xl p-7 border border-secondary/25 text-center overflow-hidden"
        data-ocid="predictions.fantasy_cta"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/8 via-transparent to-primary/8 pointer-events-none" />
        <div className="relative">
          <div className="flex items-center justify-center gap-2 mb-3">
            <BarChart2 size={18} className="text-secondary" />
            <span className="text-[10px] font-display font-bold uppercase tracking-widest text-secondary">
              AI Fantasy Engine
            </span>
          </div>
          <h3 className="font-display font-black text-xl text-foreground mb-2">
            Get Personalized Fantasy Tips
          </h3>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            AI-powered dream team suggestions, player form analysis, pitch
            reports & top picks — updated before every match.
          </p>
          <div className="flex items-center justify-center gap-3 mt-5 flex-wrap">
            <Button
              className="bg-secondary/20 border border-secondary/30 text-secondary hover:bg-secondary hover:text-secondary-foreground transition-smooth gap-2"
              variant="outline"
              data-ocid="predictions.fantasy_tips_button"
            >
              <TrendingUp size={14} /> Get Fantasy Tips
            </Button>
            <Button
              variant="ghost"
              className="text-muted-foreground hover:text-foreground gap-2"
              data-ocid="predictions.notify_button"
            >
              <Trophy size={14} /> Pre-match Alerts
            </Button>
          </div>
        </div>
      </motion.div>

      <AdPlaceholder
        type="banner"
        label="MyTeam11 — Join & Win ₹1 Crore Daily"
      />
    </div>
  );
}
