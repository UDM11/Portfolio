import * as React from "react";

import { cn } from "@/lib/utils";

export function GlowCard({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "relative rounded-2xl border border-border bg-card p-8 shadow-soft card-lift overflow-hidden",
        className
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-16 -right-16 h-32 w-32 rounded-full bg-primary/10 blur-[100px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-16 -left-16 h-32 w-32 rounded-full bg-accent/10 blur-[100px]"
      />
      {children}
    </div>
  );
}

