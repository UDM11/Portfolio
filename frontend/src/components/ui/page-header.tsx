import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const pageHeaderVariants = cva("mb-8", {
  variants: {
    compact: {
      true: "mb-4",
    },
  },
  defaultVariants: {
    compact: false,
  },
});

interface PageHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
  compact?: boolean;
}

export function PageHeader({
  title,
  description,
  action,
  className,
  compact = false,
}: PageHeaderProps) {
  return (
    <div className={cn(pageHeaderVariants({ compact }), className)}>
    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
      <div>
        <h1 className="text-2xl font-display font-bold tracking-tight text-foreground">
          {title}
        </h1>
        {description && (
          <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {action && <div className="flex items-center gap-3">{action}</div>}
    </div>
    </div>
  );
}

export { pageHeaderVariants };
