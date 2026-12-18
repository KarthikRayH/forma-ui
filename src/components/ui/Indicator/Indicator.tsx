"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Badge } from "../Badge/index.js";
/** Attach a count or status label to a control. */
export const Indicator = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement> & { label: string }
>(function Indicator({ label, children, className, ...props }, ref) {
  return (
    <span {...props} ref={ref} className={cn("fu-indicator", className)}>
      {children}
      <Badge intent="danger" variant="solid">
        {label}
      </Badge>
    </span>
  );
});
export type IndicatorProps = React.ComponentPropsWithoutRef<typeof Indicator>;
