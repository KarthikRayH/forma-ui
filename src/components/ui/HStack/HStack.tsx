"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
export type HStackProps = React.ComponentPropsWithoutRef<"div"> & {
  /** Compose onto a single child. */ asChild?: boolean;
  gap?: React.CSSProperties["gap"];
};
/** Render hstack content with inherited theme tokens. */
export const HStack = React.forwardRef<HTMLDivElement, HStackProps>(
  function HStack({ asChild, className, gap, style, ...props }, ref) {
    const Element = asChild ? Slot.Root : "div";
    return (
      <Element
        {...props}
        ref={ref}
        className={cn("fu-stack fu-row", className)}
        style={{ gap, ...style }}
      />
    );
  },
);
