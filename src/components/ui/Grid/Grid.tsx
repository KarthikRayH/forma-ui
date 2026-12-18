"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
export type GridProps = React.ComponentPropsWithoutRef<"div"> & {
  /** Compose onto a single child. */ asChild?: boolean;
  gap?: React.CSSProperties["gap"];
  columns?: number;
};
/** Render grid content with inherited theme tokens. */
export const Grid = React.forwardRef<HTMLDivElement, GridProps>(function Grid(
  { asChild, className, gap, style, columns, ...props },
  ref,
) {
  const Element = asChild ? Slot.Root : "div";
  return (
    <Element
      {...props}
      ref={ref}
      className={cn("fu-grid", className)}
      style={{
        gap,
        gridTemplateColumns: columns
          ? `repeat(${columns},minmax(0,1fr))`
          : undefined,
        ...style,
      }}
    />
  );
});
