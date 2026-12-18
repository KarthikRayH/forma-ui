"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
export type BlockquoteProps = React.ComponentPropsWithoutRef<"blockquote"> & {
  /** Compose onto a single child. */ asChild?: boolean;
};
/** Render blockquote content with inherited theme tokens. */
export const Blockquote = React.forwardRef<HTMLQuoteElement, BlockquoteProps>(
  function Blockquote({ asChild, className, ...props }, ref) {
    const Element = asChild ? Slot.Root : "blockquote";
    return (
      <Element {...props} ref={ref} className={cn("fu-quote", className)} />
    );
  },
);
