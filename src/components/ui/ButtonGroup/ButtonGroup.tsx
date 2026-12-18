"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
export type ButtonGroupProps = React.ComponentPropsWithoutRef<"div"> & {
  /** Compose onto a single child. */ asChild?: boolean;
};
/** Render button group content with inherited theme tokens. */
export const ButtonGroup = React.forwardRef<HTMLDivElement, ButtonGroupProps>(
  function ButtonGroup({ asChild, className, ...props }, ref) {
    const Element = asChild ? Slot.Root : "div";
    return (
      <Element
        role="group"
        {...props}
        ref={ref}
        className={cn("fu-group", className)}
      />
    );
  },
);
