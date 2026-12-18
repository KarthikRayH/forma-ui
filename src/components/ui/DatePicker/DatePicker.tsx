"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Input } from "../Input/index.js";

export type DatePickerProps = React.ComponentPropsWithoutRef<"input"> & {
  error?: boolean;
};
/** Collect date input with native form and keyboard support. */
export const DatePicker = React.forwardRef<HTMLInputElement, DatePickerProps>(
  function DatePicker({ error, className, ...props }, ref) {
    return (
      <Input
        type="date"
        aria-invalid={error || undefined}
        {...props}
        ref={ref}
        className={cn("fu-date", className)}
      />
    );
  },
);
