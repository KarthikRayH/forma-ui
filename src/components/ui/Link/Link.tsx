"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
export type LinkProps = React.ComponentPropsWithoutRef<"a"> & {
  /** Compose onto a single child. */ asChild?: boolean;
};
/** Render link content with inherited theme tokens. */
export const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(
  function Link({ asChild, className, ...props }, ref) {
    const Element = asChild ? Slot.Root : "a";
    return (
      <Element {...props} ref={ref} className={cn("fu-link", className)} />
    );
  },
);
