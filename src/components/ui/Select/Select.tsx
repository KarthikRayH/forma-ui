"use client";
import { cn } from "../../../utils.js";
import * as React from "react";

export type SelectProps = React.ComponentPropsWithoutRef<"select"> & {
  error?: boolean;
  options?: { value: string; label: string; disabled?: boolean }[];
};
/** Collect select input with native form and keyboard support. */
export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  function Select({ error, className, options, children, ...props }, ref) {
    return (
      <select
        aria-invalid={error || undefined}
        {...props}
        ref={ref}
        className={cn("fu-input", className)}
      >
        {children ??
          options?.map((o) => (
            <option key={o.value} disabled={o.disabled} value={o.value}>
              {o.label}
            </option>
          ))}
      </select>
    );
  },
);
