"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
export type EmptyStateProps = React.ComponentPropsWithoutRef<"section"> & {
  /** Compose onto a single child. */ asChild?: boolean;
};
/** Render empty state content with inherited theme tokens. */
export const EmptyState = React.forwardRef<HTMLElement, EmptyStateProps>(
  function EmptyState({ asChild, className, ...props }, ref) {
    const Element = asChild ? Slot.Root : "section";
    return (
      <Element {...props} ref={ref} className={cn("fu-empty", className)} />
    );
  },
);
