"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
export type LabelProps = React.ComponentPropsWithoutRef<"label"> & {
  /** Compose onto a single child. */ asChild?: boolean;
};
/** Render label content with inherited theme tokens. */
export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  function Label({ asChild, className, ...props }, ref) {
    const Element = asChild ? Slot.Root : "label";
    return (
      <Element {...props} ref={ref} className={cn("fu-label", className)} />
    );
  },
);
