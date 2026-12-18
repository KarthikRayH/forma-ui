"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
export type VStackProps = React.ComponentPropsWithoutRef<"div"> & {
  /** Compose onto a single child. */ asChild?: boolean;
  gap?: React.CSSProperties["gap"];
};
/** Render vstack content with inherited theme tokens. */
export const VStack = React.forwardRef<HTMLDivElement, VStackProps>(
  function VStack({ asChild, className, gap, style, ...props }, ref) {
    const Element = asChild ? Slot.Root : "div";
    return (
      <Element
        {...props}
        ref={ref}
        className={cn("fu-stack", className)}
        style={{ gap, ...style }}
      />
    );
  },
);
