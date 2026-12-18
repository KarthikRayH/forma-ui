"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Progress as P } from "radix-ui";
/** Display progress in a compact ring. */
export const CircularProgress = React.forwardRef<
  HTMLDivElement,
  P.ProgressProps
>(function CircularProgress(
  { value = 0, max = 100, className, ...props },
  ref,
) {
  return (
    <P.Root
      {...props}
      ref={ref}
      value={value}
      max={max}
      className={cn("fu-circular", className)}
    >
      <svg viewBox="0 0 40 40" aria-hidden>
        <circle cx="20" cy="20" r="17" />
        <circle
          cx="20"
          cy="20"
          r="17"
          pathLength="100"
          strokeDasharray={String(((value ?? 0) / max) * 100) + " 100"}
        />
      </svg>
    </P.Root>
  );
});
export type CircularProgressProps = React.ComponentPropsWithoutRef<
  typeof CircularProgress
>;
