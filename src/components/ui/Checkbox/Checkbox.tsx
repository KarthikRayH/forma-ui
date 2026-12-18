"use client";
import { cn } from "../../../utils.js";
import * as React from "react";

export type CheckboxProps = React.ComponentPropsWithoutRef<"input"> & {
  error?: boolean;
};
/** Collect checkbox input with native form and keyboard support. */
export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox({ error, className, ...props }, ref) {
    return (
      <input
        type="checkbox"
        aria-invalid={error || undefined}
        {...props}
        ref={ref}
        className={cn("fu-check", className)}
      />
    );
  },
);
