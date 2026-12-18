"use client";
import { cn } from "../../../utils.js";
import * as React from "react";

export type RadioProps = React.ComponentPropsWithoutRef<"input"> & {
  error?: boolean;
};
/** Collect radio input with native form and keyboard support. */
export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  function Radio({ error, className, ...props }, ref) {
    return (
      <input
        type="radio"
        aria-invalid={error || undefined}
        {...props}
        ref={ref}
        className={cn("fu-check", className)}
      />
    );
  },
);
