import { Badge } from "@/components/ui/badge";
import {
  CalendarDays,
  ChevronDown,
  ChevronUp,
  TrendingUp,
  Trophy,
  Users,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Fragment, useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { SectionHeader } from "../components/shared/SectionHeader";
import { usePointsTable } from "../hooks/useCricket";
import type { TeamStanding } from "../types/cricket";

// ─── Team color palette (by short name) ─────────────────────────────────────

const TEAM_COLORS: Record<string, string> = {
  MI: "#004BA0",
  CSK: "#F9CD05",
  KKR: "#3B2A6E",
  RR: "#2D9CDB",
  RCB: "#EC1C24",
  SRH: "#FF822A",
  DC: "#0078BC",
  GT: "#1D4C8C",
  PBKS: "#ED1B24",
  LSG: "#A72B5A",
};

const TEAM_ACCENT: Record<string, string> = {
  MI: "oklch(0.45 0.14 250)",
  CSK: "oklch(0.82 0.18 90)",
  KKR: "oklch(0.38 0.12 290)",
  RR: "oklch(0.62 0.14 240)",
  RCB: "oklch(0.55 0.19 25)",
  SRH: "oklch(0.68 0.18 38)",
  DC: "oklch(0.50 0.15 250)",
  GT: "oklch(0.42 0.12 240)",
  PBKS: "oklch(0.55 0.20 25)",
  LSG: "oklch(0.42 0.14 330)",
};

// ─── Extended team data with head-to-head / next match ───────────────────────

interface TeamExtra {
  nextMatch: string;
  nextMatchDate: string;
  topPlayer: string;
  topPlayerStat: string;
  h2hRecord: string;
}

const TEAM_EXTRAS: Record<string, TeamExtra> = {
  MI: {
    nextMatch: "MI vs KKR — Match 52",
    nextMatchDate: "Apr 27, 7:30 PM IST · Wankhede Stadium",
    topPlayer: "Jasprit Bumrah",
    topPlayerStat: "22 wickets | Econ: 6.42",
    h2hRecord: "MI leads KKR 18–12 in all-time IPL head-to-head",
  },
  CSK: {
    nextMatch: "CSK vs DC — Match 53",
    nextMatchDate: "Apr 28, 7:30 PM IST · MA Chidambaram Stadium",
    topPlayer: "Ruturaj Gaikwad",
    topPlayerStat: "574 runs | SR: 148.4",
    h2hRecord: "CSK leads DC 16–8 in all-time IPL head-to-head",
  },
  KKR: {
    nextMatch: "KKR vs MI — Match 52",
    nextMatchDate: "Apr 27, 7:30 PM IST · Eden Gardens",
    topPlayer: "Phil Salt",
    topPlayerStat: "489 runs | SR: 172.2",
    h2hRecord: "MI leads KKR 18–12 in all-time IPL head-to-head",
  },
  RR: {
    nextMatch: "RR vs SRH — Match 54",
    nextMatchDate: "Apr 29, 3:30 PM IST · Sawai Mansingh Stadium",
    topPlayer: "Yashasvi Jaiswal",
    topPlayerStat: "558 runs | SR: 166.1",
    h2hRecord: "RR leads SRH 9–7 in all-time IPL head-to-head",
  },
  RCB: {
    nextMatch: "RCB vs PBKS — Match 55",
    nextMatchDate: "Apr 30, 7:30 PM IST · M. Chinnaswamy Stadium",
    topPlayer: "Virat Kohli",
    topPlayerStat: "612 runs | SR: 155.3",
    h2hRecord: "RCB leads PBKS 15–9 in all-time IPL head-to-head",
  },
  SRH: {
    nextMatch: "SRH vs RR — Match 54",
    nextMatchDate: "Apr 29, 3:30 PM IST · Rajiv Gandhi Stadium",
    topPlayer: "Travis Head",
    topPlayerStat: "441 runs | SR: 181.5",
    h2hRecord: "RR leads SRH 9–7 in all-time IPL head-to-head",
  },
  DC: {
    nextMatch: "DC vs CSK — Match 53",
    nextMatchDate: "Apr 28, 7:30 PM IST · Arun Jaitley Stadium",
    topPlayer: "Rishabh Pant",
    topPlayerStat: "392 runs | SR: 162.3",
    h2hRecord: "CSK leads DC 16–8 in all-time IPL head-to-head",
  },
  GT: {
    nextMatch: "GT vs LSG — Match 51",
    nextMatchDate: "Apr 24, 3:30 PM IST · Narendra Modi Stadium",
    topPlayer: "Rashid Khan",
    topPlayerStat: "19 wickets | Econ: 7.11",
    h2hRecord: "GT leads LSG 5–3 in all-time IPL head-to-head",
  },
  PBKS: {
    nextMatch: "PBKS vs RCB — Match 55",
    nextMatchDate: "Apr 30, 7:30 PM IST · Mullanpur Stadium",
    topPlayer: "Shashank Singh",
    topPlayerStat: "348 runs | SR: 171.4",
    h2hRecord: "RCB leads PBKS 15–9 in all-time IPL head-to-head",
  },
  LSG: {
    nextMatch: "LSG vs GT — Match 51",
    nextMatchDate: "Apr 24, 3:30 PM IST · Ekana Stadium",
    topPlayer: "KL Rahul",
    topPlayerStat: "312 runs | SR: 130.5",
    h2hRecord: "GT leads LSG 5–3 in all-time IPL head-to-head",
  },
};

// ─── Sort types ──────────────────────────────────────────────────────────────

type SortKey =
  | "rank"
  | "matches"
  | "wins"
  | "losses"
  | "noResult"
  | "nrr"
  | "points";
type SortDir = "asc" | "desc";

// ─── Custom Recharts Tooltip ─────────────────────────────────────────────────

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { value: number }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass rounded-lg border border-border/20 px-3 py-2 text-xs shadow-elevated">
      <p className="font-display font-bold text-foreground">{label}</p>
      <p className="text-primary font-mono font-bold mt-0.5">
        {payload[0].value} pts
      </p>
    </div>
  );
}

// ─── Form Dot ────────────────────────────────────────────────────────────────

function FormDot({ result, index }: { result: string; index: number }) {
  const base =
    "size-5 rounded-full flex items-center justify-center text-[9px] font-display font-black shrink-0";
  const style =
    result === "W"
      ? `${base} bg-emerald-500/20 text-emerald-400 border border-emerald-500/30`
      : result === "L"
        ? `${base} bg-destructive/20 text-destructive border border-destructive/30`
        : `${base} bg-muted/40 text-muted-foreground border border-border/20`;

  return (
    <motion.span
      key={`dot-${index}`}
      initial={{ scale: 0.5, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: index * 0.05 }}
      className={style}
    >
      {result}
    </motion.span>
  );
}

// ─── Expanded Row ─────────────────────────────────────────────────────────────

function ExpandedTeamRow({ team }: { team: TeamStanding }) {
  const extra = TEAM_EXTRAS[team.teamShortName];
  const accent = TEAM_ACCENT[team.teamShortName] ?? "oklch(var(--primary))";

  return (
    <motion.tr
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <td
        colSpan={8}
        className="px-4 py-0"
        style={{ borderLeft: `3px solid ${accent}` }}
      >
        <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Next Match */}
          <div className="glass rounded-xl p-3 border border-border/10">
            <div className="flex items-center gap-1.5 mb-2">
              <CalendarDays size={11} className="text-accent" />
              <span className="text-[10px] font-display font-bold uppercase tracking-widest text-muted-foreground">
                Next Match
              </span>
            </div>
            <p className="font-display font-bold text-foreground text-sm leading-snug">
              {extra?.nextMatch ?? "TBD"}
            </p>
            <p className="text-[11px] text-muted-foreground mt-1">
              {extra?.nextMatchDate ?? "—"}
            </p>
          </div>

          {/* Top Player */}
          <div className="glass rounded-xl p-3 border border-border/10">
            <div className="flex items-center gap-1.5 mb-2">
              <Trophy size={11} className="text-primary" />
              <span className="text-[10px] font-display font-bold uppercase tracking-widest text-muted-foreground">
                Top Player
              </span>
            </div>
            <p className="font-display font-bold text-foreground text-sm leading-snug">
              {extra?.topPlayer ?? "—"}
            </p>
            <p className="text-[11px] text-primary/80 font-mono mt-1">
              {extra?.topPlayerStat ?? "—"}
            </p>
          </div>

          {/* Head-to-Head */}
          <div className="glass rounded-xl p-3 border border-border/10">
            <div className="flex items-center gap-1.5 mb-2">
              <Users size={11} className="text-secondary" />
              <span className="text-[10px] font-display font-bold uppercase tracking-widest text-muted-foreground">
                Head-to-Head
              </span>
            </div>
            <p className="text-xs text-foreground/80 leading-relaxed">
              {extra?.h2hRecord ?? "—"}
            </p>
          </div>
        </div>
      </td>
    </motion.tr>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function PointsTablePage() {
  const { data: standings, isLoading } = usePointsTable();
  const [expandedTeam, setExpandedTeam] = useState<string | null>(null);
  const [sortKey, setSortKey] = useState<SortKey>("rank");
  const [sortDir, setSortDir] = useState<SortDir>("asc");

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir(key === "rank" ? "asc" : "desc");
    }
  };

  const sorted = useMemo(() => {
    if (!standings) return [];
    return [...standings].sort((a, b) => {
      const av = a[sortKey as keyof TeamStanding] as number | string;
      const bv = b[sortKey as keyof TeamStanding] as number | string;
      const cmp =
        typeof av === "number" && typeof bv === "number"
          ? av - bv
          : String(av).localeCompare(String(bv));
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [standings, sortKey, sortDir]);

  const chartData = useMemo(
    () =>
      (standings ?? []).map((t) => ({
        name: t.teamShortName,
        pts: t.points,
        nrr: Number.parseFloat(t.nrr),
      })),
    [standings],
  );

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col)
      return <span className="opacity-20 text-[8px] ml-0.5">↕</span>;
    return sortDir === "asc" ? (
      <ChevronUp size={10} className="inline ml-0.5 text-primary" />
    ) : (
      <ChevronDown size={10} className="inline ml-0.5 text-primary" />
    );
  };

  const ThBtn = ({
    col,
    children,
    className = "",
  }: {
    col: SortKey;
    children: React.ReactNode;
    className?: string;
  }) => (
    <button
      type="button"
      onClick={() => handleSort(col)}
      data-ocid={`points_table.sort.${col}`}
      className={`text-[10px] font-display font-bold uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors duration-150 select-none ${className}`}
    >
      {children}
      <SortIcon col={col} />
    </button>
  );

  return (
    <div
      className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 space-y-8"
      data-ocid="points_table.page"
    >
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <SectionHeader
          title="IPL 2025 Points Table"
          subtitle={`Last updated: ${new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}`}
          action={
            <Badge
              variant="outline"
              className="text-[10px] border-primary/30 text-primary bg-primary/10 font-mono"
            >
              LIVE
            </Badge>
          }
        />
      </motion.div>

      {/* Bar Chart */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="glass rounded-2xl border border-border/10 p-5"
        data-ocid="points_table.chart"
      >
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp size={14} className="text-primary" />
          <h3 className="text-xs font-display font-bold uppercase tracking-widest text-muted-foreground">
            Points Comparison — IPL 2025
          </h3>
        </div>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart
            data={chartData}
            margin={{ top: 0, right: 4, left: -24, bottom: 0 }}
            barSize={22}
          >
            <XAxis
              dataKey="name"
              tick={{
                fontSize: 10,
                fill: "oklch(0.58 0 0)",
                fontFamily: "Geist Mono",
              }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 9, fill: "oklch(0.58 0 0)" }}
              axisLine={false}
              tickLine={false}
              domain={[0, 20]}
            />
            <Tooltip
              content={<CustomTooltip />}
              cursor={{ fill: "oklch(0.22 0 0 / 0.3)" }}
            />
            <Bar dataKey="pts" radius={[4, 4, 0, 0]}>
              {chartData.map((entry) => (
                <Cell
                  key={entry.name}
                  fill={TEAM_COLORS[entry.name] ?? "oklch(0.68 0.18 38)"}
                  fillOpacity={0.85}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Qualifier legend */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground"
        data-ocid="points_table.legend"
      >
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-3 rounded-sm bg-emerald-500/20 border border-emerald-500/40" />
          Top 4 — Playoff Qualifiers
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-3 rounded-sm bg-muted/30 border border-border/20" />
          Eliminated from playoff contention
        </span>
        <span className="flex items-center gap-1.5 ml-auto font-mono text-[10px]">
          Click any row to expand team details
        </span>
      </motion.div>

      {/* Table */}
      {isLoading ? (
        <div className="space-y-2" data-ocid="points_table.loading_state">
          {Array.from({ length: 10 }, (_, i) => i).map((i) => (
            <div
              key={i}
              className="h-14 rounded-xl bg-muted/20 animate-pulse"
              style={{ animationDelay: `${i * 60}ms` }}
            />
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="glass rounded-2xl border border-border/10 overflow-hidden"
          data-ocid="points_table.table"
        >
          {/* Scrollable container with sticky team column on mobile */}
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full text-sm min-w-[480px]">
              <thead>
                <tr className="border-b border-border/20 bg-muted/20">
                  <th className="text-left px-4 py-3 w-10 sticky left-0 bg-muted/20 z-10">
                    <ThBtn col="rank">#</ThBtn>
                  </th>
                  <th className="text-left px-4 py-3 sticky left-10 bg-muted/20 z-10 min-w-[140px]">
                    <span className="text-[10px] font-display font-bold uppercase tracking-wider text-muted-foreground">
                      Team
                    </span>
                  </th>
                  <th className="text-center px-3 py-3">
                    <ThBtn col="matches">M</ThBtn>
                  </th>
                  <th className="text-center px-3 py-3">
                    <ThBtn col="wins">W</ThBtn>
                  </th>
                  <th className="text-center px-3 py-3">
                    <ThBtn col="losses">L</ThBtn>
                  </th>
                  <th className="text-center px-3 py-3 hidden sm:table-cell">
                    <ThBtn col="noResult">NR</ThBtn>
                  </th>
                  <th className="text-center px-3 py-3 hidden md:table-cell">
                    <ThBtn col="nrr">NRR</ThBtn>
                  </th>
                  <th className="text-center px-3 py-3">
                    <ThBtn col="points">Pts</ThBtn>
                  </th>
                  <th className="text-center px-3 py-3 hidden sm:table-cell">
                    <span className="text-[10px] font-display font-bold uppercase tracking-wider text-muted-foreground">
                      Form
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((team, i) => {
                  const isQualifier = team.rank <= 4;
                  const isExpanded = expandedTeam === team.teamShortName;
                  const accent =
                    TEAM_ACCENT[team.teamShortName] ?? "oklch(var(--primary))";

                  return (
                    <Fragment key={team.teamShortName}>
                      <motion.tr
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: i * 0.04 }}
                        data-ocid={`points_table.row.item.${i + 1}`}
                        onClick={() =>
                          setExpandedTeam(
                            isExpanded ? null : team.teamShortName,
                          )
                        }
                        className={`
                            border-b border-border/10 cursor-pointer transition-smooth
                            hover:bg-muted/10 group relative
                            ${isQualifier ? "bg-emerald-500/[0.03]" : ""}
                            ${isExpanded ? "bg-muted/10 border-b-0" : ""}
                          `}
                        style={{
                          borderLeft: isExpanded
                            ? `3px solid ${accent}`
                            : isQualifier
                              ? "3px solid oklch(0.62 0.17 155 / 0.5)"
                              : "3px solid transparent",
                        }}
                      >
                        {/* Rank */}
                        <td
                          className="px-4 py-3.5 sticky left-0 z-10 transition-smooth group-hover:bg-muted/10"
                          style={{
                            background: isExpanded
                              ? "oklch(var(--muted) / 0.1)"
                              : "",
                          }}
                        >
                          <span
                            className={`text-xs font-mono font-bold ${isQualifier ? "text-emerald-400" : "text-muted-foreground"}`}
                          >
                            {team.rank}
                          </span>
                        </td>

                        {/* Team */}
                        <td
                          className="px-4 py-3.5 sticky left-10 z-10 transition-smooth group-hover:bg-muted/10"
                          style={{
                            background: isExpanded
                              ? "oklch(var(--muted) / 0.1)"
                              : "",
                          }}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            {/* Color badge */}
                            <div
                              className="size-8 rounded-full flex items-center justify-center shrink-0 text-[10px] font-display font-black text-foreground shadow-sm border border-border/10"
                              style={{
                                background: `${TEAM_COLORS[team.teamShortName] ?? "#333"}40`,
                              }}
                            >
                              <span
                                style={{
                                  color:
                                    TEAM_COLORS[team.teamShortName] ?? "#fff",
                                }}
                              >
                                {team.teamShortName.slice(0, 2)}
                              </span>
                            </div>
                            <div className="min-w-0">
                              <p className="font-display font-bold text-sm text-foreground truncate">
                                {team.teamShortName}
                              </p>
                              <p className="text-[10px] text-muted-foreground hidden md:block truncate max-w-[120px]">
                                {team.teamName}
                              </p>
                            </div>
                            {isQualifier && (
                              <Badge
                                variant="outline"
                                className="hidden lg:flex text-[9px] px-1.5 py-0 border-emerald-500/40 text-emerald-400 bg-emerald-500/10 shrink-0"
                              >
                                Qualifier
                              </Badge>
                            )}
                          </div>
                        </td>

                        {/* M */}
                        <td className="px-3 py-3.5 text-center text-xs font-mono text-foreground/60">
                          {team.matches}
                        </td>
                        {/* W */}
                        <td className="px-3 py-3.5 text-center text-xs font-mono font-bold text-emerald-400">
                          {team.wins}
                        </td>
                        {/* L */}
                        <td className="px-3 py-3.5 text-center text-xs font-mono text-destructive/70">
                          {team.losses}
                        </td>
                        {/* NR */}
                        <td className="px-3 py-3.5 text-center text-xs font-mono text-foreground/40 hidden sm:table-cell">
                          {team.noResult}
                        </td>
                        {/* NRR */}
                        <td className="px-3 py-3.5 text-center text-xs font-mono hidden md:table-cell">
                          <span
                            className={
                              Number.parseFloat(team.nrr) >= 0
                                ? "text-emerald-400"
                                : "text-destructive/70"
                            }
                          >
                            {team.nrr}
                          </span>
                        </td>
                        {/* Pts */}
                        <td className="px-3 py-3.5 text-center">
                          <span
                            className="text-sm font-display font-black"
                            style={{
                              color:
                                TEAM_COLORS[team.teamShortName] ??
                                "oklch(0.68 0.18 38)",
                            }}
                          >
                            {team.points}
                          </span>
                        </td>
                        {/* Form */}
                        <td className="px-3 py-3.5 hidden sm:table-cell">
                          <div className="flex items-center gap-0.5 justify-center">
                            {team.recentForm.map((f, j) => (
                              <FormDot
                                key={`${team.teamShortName}-form-${j}`}
                                result={f}
                                index={j}
                              />
                            ))}
                          </div>
                        </td>
                      </motion.tr>

                      <AnimatePresence>
                        {isExpanded && (
                          <ExpandedTeamRow
                            key={`exp-${team.teamShortName}`}
                            team={team}
                          />
                        )}
                      </AnimatePresence>
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Footer legend */}
          <div className="px-4 py-2.5 border-t border-border/10 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] text-muted-foreground bg-muted/10">
            <span className="flex items-center gap-1.5">
              <span className="inline-block w-3 h-0.5 bg-emerald-500/60 rounded-full" />
              Playoff qualifier zone (Top 4)
            </span>
            <span className="font-mono ml-auto opacity-60">
              IPL 2025 · {sorted.length} teams · {sorted[0]?.matches ?? 0}{" "}
              matches played
            </span>
          </div>
        </motion.div>
      )}
    </div>
  );
}
