"use client";
import { cn } from "../../../utils.js";
import { useControllableState } from "../../../utils.js";
import * as React from "react";
import { DatePicker } from "../DatePicker/index.js";
type Range = [string, string];
/** Choose a start and an end with linked date constraints. */
export const DateRangePicker = React.forwardRef<
  HTMLDivElement,
  Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> & {
    value?: Range;
    defaultValue?: Range;
    onValueChange?: (v: Range) => void;
    name?: string;
    disabled?: boolean;
    required?: boolean;
  }
>(function DateRangePicker(
  {
    value,
    defaultValue = ["", ""],
    onValueChange,
    className,
    name,
    disabled,
    required,
    ...props
  },
  ref,
) {
  const [[a, b], set] = useControllableState(
    value,
    defaultValue,
    onValueChange,
  );
  return (
    <div {...props} ref={ref} className={cn("fu-dates", className)}>
      <DatePicker
        required={required}
        disabled={disabled}
        name={name && name + "Start"}
        aria-label="Start date"
        value={a}
        max={b || undefined}
        onChange={(e) => set([e.target.value, b])}
      />
      <DatePicker
        required={required}
        disabled={disabled}
        name={name && name + "End"}
        aria-label="End date"
        value={b}
        min={a || undefined}
        onChange={(e) => set([a, e.target.value])}
      />
    </div>
  );
});
export type DateRangePickerProps = React.ComponentPropsWithoutRef<
  typeof DateRangePicker
>;
