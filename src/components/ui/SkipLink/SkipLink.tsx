"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
export type SkipLinkProps = React.ComponentPropsWithoutRef<"a"> & {
  /** Compose onto a single child. */ asChild?: boolean;
};
/** Render skip link content with inherited theme tokens. */
export const SkipLink = React.forwardRef<HTMLAnchorElement, SkipLinkProps>(
  function SkipLink({ asChild, className, ...props }, ref) {
    const Element = asChild ? Slot.Root : "a";
    return (
      <Element
        href="#main"
        {...props}
        ref={ref}
        className={cn("fu-skip", className)}
      />
    );
  },
);
