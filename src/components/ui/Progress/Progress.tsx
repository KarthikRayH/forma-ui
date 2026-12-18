"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Progress as P } from "radix-ui";
/** Show determinate or indeterminate progress. */
export const Progress = React.forwardRef<HTMLDivElement, P.ProgressProps>(
  function Progress({ value, max = 100, className, ...props }, ref) {
    return (
      <P.Root
        ref={ref}
        value={value}
        max={max}
        {...props}
        className={cn("fu-progress", className)}
      >
        <P.Indicator
          style={{
            width:
              value == null
                ? "40%"
                : Math.min(100, Math.max(0, (value / max) * 100)) + "%",
          }}
        />
      </P.Root>
    );
  },
);
export type ProgressProps = React.ComponentPropsWithoutRef<typeof Progress>;
