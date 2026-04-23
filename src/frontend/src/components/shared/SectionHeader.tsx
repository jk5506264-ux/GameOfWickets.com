import type { ReactNode } from "react";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  className?: string;
}

export function SectionHeader({
  title,
  subtitle,
  action,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`flex items-start justify-between gap-4 mb-6 ${className}`}>
      <div>
        <h2 className="text-xl font-display font-black text-foreground uppercase tracking-tight">
          {title}
          <span className="inline-block ml-2 h-0.5 w-8 bg-primary rounded-full align-middle" />
        </h2>
        {subtitle && (
          <p className="mt-1 text-sm text-muted-foreground font-body">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0 mt-0.5">{action}</div>}
    </div>
  );
}
