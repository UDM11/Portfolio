import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const statCardVariants = cva(
  "flex flex-col gap-1.5",
  {
    variants: {
      variant: {
        default: "",
        accent: "text-accent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

interface StatCardProps {
  value: string | number;
  label: string;
  details?: string;
  variant?: VariantProps<typeof statCardVariants>["variant"];
  className?: string;
}

export function StatCard({
  value,
  label,
  details,
  variant = "default",
  className,
}: StatCardProps) {
  return (
    <div className={cn(statCardVariants({ variant }), className)}>
      <div className="flex items-baseline gap-1">
        <span className="text-3xl font-display font-bold tracking-tight text-foreground tabular-nums">
          {value}
        </span>
      </div>
      <p className="text-sm font-medium text-foreground">{label}</p>
      {details && (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {details}
        </p>
      )}
    </div>
  );
}

export { statCardVariants };
