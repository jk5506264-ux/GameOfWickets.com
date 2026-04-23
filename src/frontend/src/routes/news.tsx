import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Search, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { AdPlaceholder } from "../components/shared/AdPlaceholder";
import { NewsCardSkeleton } from "../components/shared/LoadingSkeleton";
import { NewsCard } from "../components/shared/NewsCard";
import { useArticles } from "../hooks/useCricket";
import type { Article } from "../types/cricket";

const CATEGORIES = [
  "All",
  "Match Report",
  "Fantasy Tips",
  "Points Table",
  "Interview",
  "Feature",
  "Stats",
] as const;

type Category = (typeof CATEGORIES)[number];

function useDebounce(value: string, delay: number): string {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

function timeAgo(timestamp: number): string {
  const diff = Date.now() - timestamp;
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins} min${mins !== 1 ? "s" : ""} ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} hr${hrs !== 1 ? "s" : ""} ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

interface TrendingArticleProps {
  article: Article;
  rank: number;
}

function TrendingArticle({ article, rank }: TrendingArticleProps) {
  return (
    <Link
      to="/news/$articleId"
      params={{ articleId: article.id }}
      data-ocid={`news.trending.item.${rank}`}
      className="group flex items-start gap-3 py-3 border-b border-border/10 last:border-0 hover:bg-muted/10 transition-smooth rounded-lg px-2 -mx-2"
    >
      <span className="font-display font-black text-2xl leading-none text-primary/30 group-hover:text-primary/60 transition-smooth w-7 shrink-0 mt-0.5">
        {rank}
      </span>
      <div className="min-w-0">
        <p className="text-xs font-display font-bold text-foreground leading-snug line-clamp-2 group-hover:text-primary transition-smooth">
          {article.title}
        </p>
        <div className="flex items-center gap-1.5 mt-1.5">
          <Clock size={9} className="text-muted-foreground" />
          <span className="text-[10px] text-muted-foreground">
            {timeAgo(article.publishDate)}
          </span>
          <span className="text-[9px] text-muted-foreground/50">·</span>
          <span className="text-[10px] text-muted-foreground">
            {(article.engagement.views / 1000).toFixed(0)}K views
          </span>
        </div>
      </div>
    </Link>
  );
}

export function NewsPage() {
  const { data: articles, isLoading } = useArticles();
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearch = useDebounce(searchQuery, 300);

  const filteredArticles = useMemo(() => {
    if (!articles) return [];
    let filtered = articles;
    if (activeCategory !== "All") {
      filtered = filtered.filter((a) => a.category === activeCategory);
    }
    if (debouncedSearch.trim()) {
      const q = debouncedSearch.toLowerCase();
      filtered = filtered.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q) ||
          a.author.toLowerCase().includes(q),
      );
    }
    return filtered;
  }, [articles, activeCategory, debouncedSearch]);

  const trendingArticles = useMemo(() => {
    if (!articles) return [];
    return [...articles]
      .sort((a, b) => b.engagement.views - a.engagement.views)
      .slice(0, 5);
  }, [articles]);

  const articleCount = filteredArticles.length;
  const lastUpdated = articles?.[0]
    ? timeAgo(articles[0].publishDate)
    : "recently";

  return (
    <div
      className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6"
      data-ocid="news.page"
    >
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mb-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-2">
          <div>
            <h1 className="text-3xl font-display font-black text-foreground uppercase tracking-tight">
              IPL News
              <span className="inline-block ml-3 h-0.5 w-10 bg-primary rounded-full align-middle" />
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Breaking news, match reports & expert analysis for IPL 2025
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs text-muted-foreground shrink-0">
            <span className="flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-primary live-pulse" />
              {articleCount} articles
            </span>
            <span className="hidden sm:block">·</span>
            <span className="hidden sm:flex items-center gap-1">
              <Clock size={10} />
              Updated {lastUpdated}
            </span>
          </div>
        </div>
      </motion.div>

      <AdPlaceholder
        type="leaderboard"
        label="IPL 2025 Sponsor — Dream11 Play Now"
        className="mb-6"
      />

      {/* Filters & Search */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.07 }}
        className="mb-6 space-y-3"
      >
        {/* Search */}
        <div className="relative">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
          />
          <Input
            placeholder="Search news, authors, categories…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-card/60 border-border/20 text-sm placeholder:text-muted-foreground/50 focus:border-primary/40 focus:ring-primary/20"
            data-ocid="news.search_input"
          />
        </div>

        {/* Category chips */}
        <div
          className="flex items-center gap-2 overflow-x-auto scrollbar-thin pb-1"
          data-ocid="news.category_filters"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              data-ocid={`news.category_filter.${cat.toLowerCase().replace(/\s+/g, "_")}`}
              className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-display font-bold transition-smooth border ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground border-primary shadow-accent"
                  : "glass border-border/20 text-muted-foreground hover:text-foreground hover:border-primary/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Main Content + Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {/* Article Grid */}
        <div className="lg:col-span-2" data-ocid="news.articles_section">
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <NewsCardSkeleton key={i} />
              ))}
            </div>
          ) : filteredArticles.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass rounded-xl p-12 text-center border border-border/10"
              data-ocid="news.empty_state"
            >
              <p className="text-4xl mb-3">📰</p>
              <p className="font-display font-bold text-foreground text-lg">
                No articles found
              </p>
              <p className="text-sm text-muted-foreground mt-1 mb-4">
                Try a different search or category filter
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setActiveCategory("All");
                  setSearchQuery("");
                }}
                className="border-primary/30 text-primary hover:bg-primary/10"
                data-ocid="news.clear_filters_button"
              >
                Clear Filters
              </Button>
            </motion.div>
          ) : (
            <div className="space-y-6" data-ocid="news.list">
              {/* First row — 2 featured */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredArticles.slice(0, 2).map((a, i) => (
                  <motion.div
                    key={a.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: i * 0.07 }}
                  >
                    <NewsCard article={a} index={i} featured />
                  </motion.div>
                ))}
              </div>

              {/* Ad between rows */}
              {filteredArticles.length > 2 && (
                <AdPlaceholder
                  type="banner"
                  label="MyTeam11 Fantasy — Build Your Dream XI"
                />
              )}

              {/* Remaining articles */}
              {filteredArticles.length > 2 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {filteredArticles.slice(2).map((a, i) => (
                    <motion.div
                      key={a.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: (i + 2) * 0.05 }}
                    >
                      <NewsCard article={a} index={i + 2} />
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Sidebar — Trending (desktop) */}
        <aside className="lg:col-span-1 space-y-4" data-ocid="news.sidebar">
          {/* Trending section */}
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="glass rounded-xl border border-border/10 p-4"
            data-ocid="news.trending_section"
          >
            <div className="flex items-center gap-2 mb-3 pb-3 border-b border-border/10">
              <TrendingUp size={14} className="text-primary" />
              <h3 className="font-display font-black text-sm text-foreground uppercase tracking-wide">
                Trending Now
              </h3>
            </div>
            {isLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-10 rounded bg-muted/20 animate-pulse"
                  />
                ))}
              </div>
            ) : (
              <div>
                {trendingArticles.map((a, i) => (
                  <TrendingArticle key={a.id} article={a} rank={i + 1} />
                ))}
              </div>
            )}
          </motion.div>

          {/* Ad rectangle */}
          <AdPlaceholder
            type="rectangle"
            label="Sponsor — Bet365 Cricket Odds"
          />

          {/* Category quick links */}
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.22 }}
            className="glass rounded-xl border border-border/10 p-4"
          >
            <h3 className="font-display font-black text-sm text-foreground uppercase tracking-wide mb-3 pb-3 border-b border-border/10">
              Browse by Category
            </h3>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.filter((c) => c !== "All").map((cat) => {
                const count =
                  articles?.filter((a) => a.category === cat).length ?? 0;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-display font-bold glass border border-border/15 text-muted-foreground hover:text-primary hover:border-primary/30 transition-smooth"
                    data-ocid={`news.sidebar_category.${cat.toLowerCase().replace(/\s+/g, "_")}`}
                  >
                    {cat}
                    {count > 0 && (
                      <Badge
                        variant="secondary"
                        className="text-[9px] px-1 py-0 h-4 min-w-[16px] bg-muted/60 text-muted-foreground"
                      >
                        {count}
                      </Badge>
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Schedule CTA */}
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.28 }}
            className="glass rounded-xl border border-primary/15 p-4 text-center"
          >
            <p className="text-xl mb-2">🏏</p>
            <p className="font-display font-bold text-sm text-foreground mb-1">
              Live Match On Now
            </p>
            <p className="text-xs text-muted-foreground mb-3">
              RR vs MI — Match 48
            </p>
            <Link to="/live-scores" data-ocid="news.live_scores_cta">
              <Button
                size="sm"
                className="w-full bg-primary/15 border border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-smooth text-xs"
                variant="outline"
              >
                View Live Scores <ArrowRight size={11} className="ml-1.5" />
              </Button>
            </Link>
          </motion.div>
        </aside>
      </div>

      {/* Mobile Trending — shown below articles on mobile */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        className="lg:hidden mt-6 glass rounded-xl border border-border/10 p-4"
        data-ocid="news.trending_mobile"
      >
        <div className="flex items-center gap-2 mb-3 pb-3 border-b border-border/10">
          <TrendingUp size={14} className="text-primary" />
          <h3 className="font-display font-black text-sm text-foreground uppercase tracking-wide">
            Trending Now
          </h3>
        </div>
        {trendingArticles.map((a, i) => (
          <TrendingArticle key={a.id} article={a} rank={i + 1} />
        ))}
      </motion.div>
    </div>
  );
}

export default NewsPage;
