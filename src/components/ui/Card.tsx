import { cn } from "@/lib/utils";
import type { HTMLAttributes, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  glow?: "none" | "cyan" | "purple";
}

export function Card({ className, glow = "none", children, ...rest }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border-subtle bg-bg-card",
        "relative overflow-hidden",
        glow === "cyan" && "shadow-glow",
        glow === "purple" && "shadow-glow-purple",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  title,
  subtitle,
  icon,
  right,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  icon?: ReactNode;
  right?: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between border-b border-border-subtle px-5 py-4">
      <div className="flex items-center gap-3">
        {icon && (
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-bg-elevated text-accent-cyan">
            {icon}
          </span>
        )}
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-secondary">
            {title}
          </div>
          {subtitle && (
            <div className="mt-0.5 text-xs text-text-muted">{subtitle}</div>
          )}
        </div>
      </div>
      {right && <div>{right}</div>}
    </div>
  );
}

export function CardBody({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={cn("p-5", className)}>{children}</div>;
}
