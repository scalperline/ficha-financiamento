import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FormSectionProps {
  title: string;
  subtitle?: string;
  icon: ReactNode;
  headerRight?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function FormSection({
  title,
  subtitle,
  icon,
  headerRight,
  children,
  className,
}: FormSectionProps) {
  return (
    <div
      className={cn(
        "bg-card rounded-xl border border-border shadow-sm overflow-hidden",
        className
      )}
    >
      <div className="flex items-center gap-3 px-6 py-4 border-b border-border bg-secondary/40">
        <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary/10 text-primary shrink-0">
          {icon}
        </div>
        <div className="flex items-start justify-between gap-4 flex-1">
          <div>
            <h2 className="text-sm font-semibold text-foreground leading-tight">
              {title}
            </h2>
            {subtitle && (
              <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>
            )}
          </div>
          {headerRight ? <div className="pt-0.5">{headerRight}</div> : null}
        </div>
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
}
