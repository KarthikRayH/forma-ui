"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
export type BoxProps = React.ComponentPropsWithoutRef<"div"> & {
  /** Compose onto a single child. */ asChild?: boolean;
};
/** Render box content with inherited theme tokens. */
export const Box = React.forwardRef<HTMLDivElement, BoxProps>(function Box(
  { asChild, className, ...props },
  ref,
) {
  const Element = asChild ? Slot.Root : "div";
  return <Element {...props} ref={ref} className={cn("fu-box", className)} />;
});
