"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
export type SpacerProps = React.ComponentPropsWithoutRef<"div"> & {
  /** Compose onto a single child. */ asChild?: boolean;
};
/** Render spacer content with inherited theme tokens. */
export const Spacer = React.forwardRef<HTMLDivElement, SpacerProps>(
  function Spacer({ asChild, className, ...props }, ref) {
    const Element = asChild ? Slot.Root : "div";
    return (
      <Element
        aria-hidden="true"
        {...props}
        ref={ref}
        className={cn("fu-spacer", className)}
      />
    );
  },
);
