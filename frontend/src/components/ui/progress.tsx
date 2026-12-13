import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const progressVariants = cva(
  "w-full rounded-full h-2 bg-secondary overflow-hidden",
  {
    variants: {
      variant: {
        default: "bg-primary",
        accent: "bg-accent",
        destructive: "bg-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof progressVariants> {
  value?: number;
}

function Progress({ className, variant, value = 0, ...props }: ProgressProps) {
  return (
    <div className={cn(progressVariants({ variant }), className)} {...props}>
      <div
        className="h-full transition-all duration-700 ease-out will-change-transform"
        style={{ transform: `translateX(-${100 - value}%)` }}
      />
    </div>
  );
}

export { Progress, progressVariants };
