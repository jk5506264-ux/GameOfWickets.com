import { Badge } from "@/components/ui/badge";
import { Link } from "@tanstack/react-router";
import { Eye, Share2 } from "lucide-react";
import type { Article } from "../../types/cricket";

interface NewsCardProps {
  article: Article;
  index?: number;
  featured?: boolean;
}

function timeAgo(timestamp: number): string {
  const diff = Date.now() - timestamp;
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins} min${mins !== 1 ? "s" : ""} ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} hr${hrs !== 1 ? "s" : ""} ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

const CATEGORY_COLORS: Record<string, string> = {
  "Match Report": "bg-primary/15 text-primary border-primary/25",
  "Fantasy Tips": "bg-secondary/20 text-secondary border-secondary/30",
  "Points Table": "bg-accent/15 text-accent border-accent/25",
  Interview: "bg-secondary/20 text-secondary border-secondary/30",
  Feature: "bg-muted/60 text-muted-foreground border-border/30",
  Stats: "bg-accent/15 text-accent border-accent/25",
};

export function NewsCard({
  article,
  index = 0,
  featured = false,
}: NewsCardProps) {
  const categoryClass =
    CATEGORY_COLORS[article.category] ??
    "bg-muted/60 text-muted-foreground border-border/30";

  if (featured) {
    return (
      <Link
        to="/news/$articleId"
        params={{ articleId: article.id }}
        data-ocid={`news_card.item.${index + 1}`}
      >
        <article className="glass rounded-xl overflow-hidden card-hover border border-primary/20 relative group">
          <div className="relative h-44 overflow-hidden bg-muted/30">
            <img
              src={article.imageUrl}
              alt={article.title}
              className="w-full h-full object-cover transition-smooth group-hover:scale-105"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  "/assets/images/placeholder.svg";
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
            <div className="absolute top-3 left-3">
              <span
                className={`text-[10px] font-display font-bold px-2 py-0.5 rounded-full border ${categoryClass} uppercase tracking-wide`}
              >
                {article.category}
              </span>
            </div>
            <div className="absolute top-3 right-3 bg-primary text-primary-foreground text-xs font-display font-black size-7 rounded-full flex items-center justify-center">
              {index + 1}
            </div>
          </div>
          <div className="p-4">
            <h3 className="font-display font-bold text-foreground leading-snug line-clamp-3 text-sm group-hover:text-primary transition-smooth">
              {article.title}
            </h3>
            <div className="mt-3 flex items-center justify-between text-[10px] text-muted-foreground">
              <span className="flex items-center gap-1">
                <Eye size={10} />
                {(article.engagement.views / 1000).toFixed(0)}K
              </span>
              <span>{timeAgo(article.publishDate)}</span>
            </div>
          </div>
        </article>
      </Link>
    );
  }

  return (
    <Link
      to="/news/$articleId"
      params={{ articleId: article.id }}
      data-ocid={`news_card.item.${index + 1}`}
    >
      <article className="glass rounded-xl overflow-hidden card-hover border border-border/10 group flex gap-0 flex-col sm:flex-row">
        <div className="relative sm:w-28 h-32 sm:h-auto overflow-hidden bg-muted/30 shrink-0">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-full h-full object-cover transition-smooth group-hover:scale-105"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "/assets/images/placeholder.svg";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/20" />
        </div>
        <div className="p-4 flex flex-col justify-between min-w-0">
          <div>
            <Badge
              variant="outline"
              className={`text-[9px] px-1.5 py-0.5 ${categoryClass} mb-2 font-display font-bold uppercase tracking-wide`}
            >
              {article.category}
            </Badge>
            <h3 className="font-display font-bold text-sm text-foreground leading-snug line-clamp-2 group-hover:text-primary transition-smooth">
              {article.title}
            </h3>
          </div>
          <div className="mt-2 flex items-center justify-between text-[10px] text-muted-foreground">
            <span className="truncate">{article.author}</span>
            <span className="flex items-center gap-2 shrink-0">
              <span className="flex items-center gap-1">
                <Share2 size={9} />
                {(article.engagement.shares / 1000).toFixed(1)}K
              </span>
              <span>{timeAgo(article.publishDate)}</span>
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
