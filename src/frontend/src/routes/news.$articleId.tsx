import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  Calendar,
  Eye,
  Facebook,
  Link2,
  Share2,
  Twitter,
  User,
} from "lucide-react";
import { motion } from "motion/react";
import { useMemo } from "react";
import { AdPlaceholder } from "../components/shared/AdPlaceholder";
import { NewsCard } from "../components/shared/NewsCard";
import { SectionHeader } from "../components/shared/SectionHeader";
import { useArticle, useArticles } from "../hooks/useCricket";

const CATEGORY_COLORS: Record<string, string> = {
  "Match Report": "bg-primary/15 text-primary border-primary/25",
  "Fantasy Tips": "bg-secondary/20 text-secondary border-secondary/30",
  "Points Table": "bg-accent/15 text-accent border-accent/25",
  Interview: "bg-secondary/20 text-secondary border-secondary/30",
  Feature: "bg-muted/60 text-muted-foreground border-border/30",
  Stats: "bg-accent/15 text-accent border-accent/25",
};

function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function ArticleLoadingSkeleton() {
  return (
    <div
      className="max-w-3xl mx-auto px-4 md:px-6 py-10 animate-pulse"
      data-ocid="article.loading_state"
    >
      <div className="h-4 w-24 rounded-full bg-muted/40 mb-6" />
      <div className="h-7 w-28 rounded-full bg-muted/40 mb-4" />
      <div className="h-10 w-full rounded bg-muted/40 mb-2" />
      <div className="h-10 w-4/5 rounded bg-muted/40 mb-6" />
      <div className="flex gap-4 mb-6">
        <div className="h-4 w-32 rounded bg-muted/40" />
        <div className="h-4 w-24 rounded bg-muted/40" />
        <div className="h-4 w-20 rounded bg-muted/40" />
      </div>
      <div className="h-72 w-full rounded-2xl bg-muted/40 mb-8" />
      <div className="space-y-3">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-4 w-full rounded bg-muted/40" />
        ))}
        <div className="h-4 w-3/4 rounded bg-muted/40" />
      </div>
    </div>
  );
}

export function ArticleDetailPage() {
  const { articleId } = useParams({ from: "/news/$articleId" });
  const { data: article, isLoading } = useArticle(articleId);
  const { data: allArticles } = useArticles();

  const relatedArticles = useMemo(() => {
    if (!allArticles || !article) return [];
    return allArticles
      .filter((a) => a.id !== article.id && a.category === article.category)
      .slice(0, 3);
  }, [allArticles, article]);

  const fallbackRelated = useMemo(() => {
    if (!allArticles || !article) return [];
    return allArticles.filter((a) => a.id !== article.id).slice(0, 3);
  }, [allArticles, article]);

  const displayRelated =
    relatedArticles.length >= 2 ? relatedArticles : fallbackRelated;

  if (isLoading) return <ArticleLoadingSkeleton />;

  if (!article) {
    return (
      <div
        className="max-w-3xl mx-auto px-4 md:px-6 py-20 text-center"
        data-ocid="article.error_state"
      >
        <p className="text-6xl mb-5">📰</p>
        <h1 className="font-display font-black text-foreground text-2xl mb-2">
          Article Not Found
        </h1>
        <p className="text-sm text-muted-foreground mb-6">
          This article may have been removed or the link is invalid.
        </p>
        <Link to="/news" data-ocid="article.back_to_news_button">
          <Button
            variant="outline"
            className="border-primary/30 text-primary hover:bg-primary/10"
          >
            <ArrowLeft size={14} className="mr-2" />
            Back to News
          </Button>
        </Link>
      </div>
    );
  }

  const categoryClass =
    CATEGORY_COLORS[article.category] ??
    "bg-muted/60 text-muted-foreground border-border/30";

  return (
    <div data-ocid="article.page">
      {/* Hero Image — full width with overlay */}
      <div className="relative w-full h-56 sm:h-80 md:h-96 overflow-hidden bg-muted/30">
        <img
          src={article.imageUrl}
          alt={article.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "/assets/images/placeholder.svg";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        {/* Category badge on hero */}
        <div className="absolute top-4 left-4">
          <span
            className={`text-[10px] font-display font-bold px-3 py-1 rounded-full border uppercase tracking-widest ${categoryClass}`}
          >
            {article.category}
          </span>
        </div>
      </div>

      {/* Article Content */}
      <div className="max-w-3xl mx-auto px-4 md:px-6 pb-12">
        {/* Back nav */}
        <div className="py-5 flex items-center justify-between">
          <Link
            to="/news"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-smooth"
            data-ocid="article.back_link"
          >
            <ArrowLeft size={14} />
            All News
          </Link>
          <Badge
            variant="outline"
            className={`text-[9px] px-2 py-0.5 font-display font-bold uppercase tracking-wide border ${categoryClass}`}
          >
            {article.category}
          </Badge>
        </div>

        <motion.article
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Headline */}
          <h1
            className="text-2xl sm:text-3xl md:text-4xl font-display font-black text-foreground leading-tight mb-5"
            data-ocid="article.headline"
          >
            {article.title}
          </h1>

          {/* Meta bar */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground mb-6 pb-5 border-b border-border/15">
            <span className="flex items-center gap-1.5 font-medium text-foreground/70">
              <User size={11} />
              By {article.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar size={11} />
              {formatDate(article.publishDate)}
            </span>
            <span className="flex items-center gap-1.5">
              <Eye size={11} />
              {(article.engagement.views / 1000).toFixed(0)}K views
            </span>
            <span className="flex items-center gap-1.5">
              <Share2 size={11} />
              {(article.engagement.shares / 1000).toFixed(1)}K shares
            </span>
          </div>

          {/* Social share */}
          <div
            className="flex items-center gap-2 mb-7"
            data-ocid="article.share_section"
            aria-label="Share article"
          >
            <span className="text-xs font-display font-bold text-muted-foreground uppercase tracking-wide mr-1">
              Share:
            </span>
            <button
              type="button"
              aria-label="Share on Twitter"
              data-ocid="article.share_twitter"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full glass border border-border/15 text-xs text-muted-foreground hover:text-primary hover:border-primary/30 transition-smooth"
            >
              <Twitter size={11} />
              Twitter
            </button>
            <button
              type="button"
              aria-label="Share on Facebook"
              data-ocid="article.share_facebook"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full glass border border-border/15 text-xs text-muted-foreground hover:text-accent hover:border-accent/30 transition-smooth"
            >
              <Facebook size={11} />
              Facebook
            </button>
            <button
              type="button"
              aria-label="Copy link"
              data-ocid="article.copy_link_button"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full glass border border-border/15 text-xs text-muted-foreground hover:text-foreground hover:border-border/30 transition-smooth"
              onClick={() =>
                navigator.clipboard.writeText(window.location.href)
              }
            >
              <Link2 size={11} />
              Copy Link
            </button>
          </div>

          {/* In-article Ad */}
          <AdPlaceholder
            type="leaderboard"
            label="Sponsored — IPL Fantasy League by Dream11"
            className="mb-8"
          />

          {/* Article Body */}
          <div className="prose-article" data-ocid="article.body">
            {article.body.split("\n\n").map((para) => (
              <p
                key={para.slice(0, 40)}
                className="text-foreground/85 text-base leading-[1.85] mb-5 font-body"
              >
                {para}
              </p>
            ))}

            {/* Extended content to show rich typography */}
            <p className="text-foreground/85 text-base leading-[1.85] mb-5 font-body">
              The match showcased everything that makes IPL cricket the most
              exciting T20 league in the world — powerplay fireworks, spin
              battles in the middle overs, and a nail-biting finish that had
              fans on the edge of their seats right to the final delivery. With
              playoff spots still up for grabs, every point matters more than
              ever.
            </p>
            <p className="text-foreground/85 text-base leading-[1.85] mb-5 font-body">
              Team management on both sides will now turn their attention to the
              next fixture. Squad fitness, pitch conditions, and the toss will
              all play crucial roles as the race for the top four intensifies in
              the final stretch of the IPL 2025 league stage.
            </p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-border/10">
            {["IPL 2025", article.category, "Cricket"].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full text-[11px] font-display font-bold glass border border-border/15 text-muted-foreground"
              >
                #{tag.replace(/\s+/g, "")}
              </span>
            ))}
          </div>
        </motion.article>

        {/* Ad block after article */}
        <AdPlaceholder
          type="banner"
          label="MyTeam11 Fantasy — Pick Your Dream XI Today"
          className="mt-10"
        />

        <Separator className="my-10 bg-border/15" />

        {/* Related Articles */}
        {displayRelated.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            data-ocid="article.related_section"
          >
            <SectionHeader
              title="Related Articles"
              subtitle="More stories you might like"
              action={
                <Link to="/news" data-ocid="article.all_news_link">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-xs text-muted-foreground hover:text-primary gap-1"
                  >
                    All News <ArrowLeft size={11} className="rotate-180" />
                  </Button>
                </Link>
              }
            />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {displayRelated.map((a, i) => (
                <motion.div
                  key={a.id}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.08 }}
                  data-ocid={`article.related.item.${i + 1}`}
                >
                  <NewsCard article={a} index={i} featured />
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}
      </div>
    </div>
  );
}

export default ArticleDetailPage;
