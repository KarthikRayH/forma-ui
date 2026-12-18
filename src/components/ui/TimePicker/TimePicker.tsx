"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Input } from "../Input/index.js";

export type TimePickerProps = React.ComponentPropsWithoutRef<"input"> & {
  error?: boolean;
};
/** Collect time input with native form and keyboard support. */
export const TimePicker = React.forwardRef<HTMLInputElement, TimePickerProps>(
  function TimePicker({ error, className, ...props }, ref) {
    return (
      <Input
        type="time"
        aria-invalid={error || undefined}
        {...props}
        ref={ref}
        className={cn("fu-time", className)}
      />
    );
  },
);
