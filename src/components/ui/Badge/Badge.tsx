"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
const badges = cva("fu-badge", {
  variants: {
    intent: {
      neutral: "fu-neutral",
      success: "fu-success",
      warning: "fu-warning",
      danger: "fu-danger",
      info: "fu-info",
      primary: "fu-primary",
    },
    variant: { soft: "fu-soft", outline: "fu-outline", solid: "fu-solid" },
  },
  defaultVariants: { intent: "primary", variant: "soft" },
});
/** Label a category or state using text and an optional indicator. */
export const Badge = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement> &
    VariantProps<typeof badges> & { dot?: boolean }
>(function Badge({ intent, variant, dot, className, children, ...props }, ref) {
  return (
    <span
      {...props}
      ref={ref}
      className={cn(badges({ intent, variant }), className)}
    >
      {dot && <span className="fu-dot" />}
      {children}
    </span>
  );
});
export type BadgeProps = React.ComponentPropsWithoutRef<typeof Badge>;
