"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
export type HeadingProps = React.ComponentPropsWithoutRef<"h2"> & {
  /** Compose onto a single child. */ asChild?: boolean;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
};
/** Render heading content with inherited theme tokens. */
export const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  function Heading({ asChild, className, level = 2, ...props }, ref) {
    const Element = asChild ? Slot.Root : (`h${level}` as const);
    return (
      <Element {...props} ref={ref} className={cn("fu-heading", className)} />
    );
  },
);
