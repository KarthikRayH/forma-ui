"use client";
import { cn } from "../../../utils.js";
import * as React from "react";

/** Indicate work in progress with an accessible label. */
export const Spinner = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(function Spinner({ className, ...props }, ref) {
  return (
    <span
      role="status"
      aria-label="Loading"
      {...props}
      ref={ref}
      className={cn("fu-spinner", className)}
    />
  );
});
export type SpinnerProps = React.ComponentPropsWithoutRef<typeof Spinner>;
