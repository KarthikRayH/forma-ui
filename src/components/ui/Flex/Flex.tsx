"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
export type FlexProps = React.ComponentPropsWithoutRef<"div"> & {
  /** Compose onto a single child. */ asChild?: boolean;
  gap?: React.CSSProperties["gap"];
};
/** Render flex content with inherited theme tokens. */
export const Flex = React.forwardRef<HTMLDivElement, FlexProps>(function Flex(
  { asChild, className, gap, style, ...props },
  ref,
) {
  const Element = asChild ? Slot.Root : "div";
  return (
    <Element
      {...props}
      ref={ref}
      className={cn("fu-flex", className)}
      style={{ gap, ...style }}
    />
  );
});
