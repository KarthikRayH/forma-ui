"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
export type ProseProps = React.ComponentPropsWithoutRef<"article"> & {
  /** Compose onto a single child. */ asChild?: boolean;
};
/** Render prose content with inherited theme tokens. */
export const Prose = React.forwardRef<HTMLElement, ProseProps>(function Prose(
  { asChild, className, ...props },
  ref,
) {
  const Element = asChild ? Slot.Root : "article";
  return <Element {...props} ref={ref} className={cn("fu-prose", className)} />;
});
