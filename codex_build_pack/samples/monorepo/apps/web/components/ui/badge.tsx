import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-sm border border-border px-2 py-0.5 text-xs font-medium",
  {
    variants: {
      variant: {
        default: "bg-surface text-foreground",
        success: "bg-surface text-success border-border",
        warning: "bg-surface text-warning border-border",
        danger: "bg-surface text-danger border-border"
      }
    },
    defaultVariants: { variant: "default" }
  }
);

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}
