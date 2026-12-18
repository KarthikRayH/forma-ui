"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
export type CodeBlockProps = React.ComponentPropsWithoutRef<"pre"> & {
  /** Compose onto a single child. */ asChild?: boolean;
};
/** Render code block content with inherited theme tokens. */
export const CodeBlock = React.forwardRef<HTMLPreElement, CodeBlockProps>(
  function CodeBlock({ asChild, className, ...props }, ref) {
    const Element = asChild ? Slot.Root : "pre";
    return (
      <Element
        tabIndex={0}
        {...props}
        ref={ref}
        className={cn("fu-code fu-block", className)}
      />
    );
  },
);
