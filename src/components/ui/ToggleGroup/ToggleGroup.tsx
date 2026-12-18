"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { ToggleGroup as T } from "radix-ui";
/** Choose one or several options using roving focus. */
export const ToggleGroup = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof T.Root> & {
    options: { value: string; label: React.ReactNode; disabled?: boolean }[];
  }
>(function ToggleGroup({ options, className, ...props }, ref) {
  return (
    <T.Root {...props} ref={ref} className={cn("fu-toggle", className)}>
      {options.map((o) => (
        <T.Item
          key={o.value}
          value={o.value}
          disabled={o.disabled}
          className="fu-btn fu-ghost"
        >
          {o.label}
        </T.Item>
      ))}
    </T.Root>
  );
});
export type ToggleGroupProps = React.ComponentPropsWithoutRef<
  typeof ToggleGroup
>;
