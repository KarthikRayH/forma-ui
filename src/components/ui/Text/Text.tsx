"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
export type TextProps = React.ComponentPropsWithoutRef<"p"> & {
  /** Compose onto a single child. */ asChild?: boolean;
};
/** Render text content with inherited theme tokens. */
export const Text = React.forwardRef<HTMLParagraphElement, TextProps>(
  function Text({ asChild, className, ...props }, ref) {
    const Element = asChild ? Slot.Root : "p";
    return (
      <Element {...props} ref={ref} className={cn("fu-text", className)} />
    );
  },
);
