"use client";
import { cn } from "../../../utils.js";
import * as React from "react";

export type InputProps = React.ComponentPropsWithoutRef<"input"> & {
  error?: boolean;
};
/** Collect text input with native form and keyboard support. */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  function Input({ error, className, ...props }, ref) {
    return (
      <input
        type="text"
        aria-invalid={error || undefined}
        {...props}
        ref={ref}
        className={cn("fu-input", className)}
      />
    );
  },
);
