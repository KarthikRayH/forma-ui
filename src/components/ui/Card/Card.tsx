"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
export type CardProps = React.ComponentPropsWithoutRef<"div"> & {
  /** Compose onto a single child. */ asChild?: boolean;
};
/** Render card content with inherited theme tokens. */
export const Card = React.forwardRef<HTMLDivElement, CardProps>(function Card(
  { asChild, className, ...props },
  ref,
) {
  const Element = asChild ? Slot.Root : "div";
  return <Element {...props} ref={ref} className={cn("fu-card", className)} />;
});
