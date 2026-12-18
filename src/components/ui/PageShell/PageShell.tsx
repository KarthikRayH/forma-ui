"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
export type PageShellProps = React.ComponentPropsWithoutRef<"div"> & {
  /** Compose onto a single child. */ asChild?: boolean;
};
/** Render page shell content with inherited theme tokens. */
export const PageShell = React.forwardRef<HTMLDivElement, PageShellProps>(
  function PageShell({ asChild, className, ...props }, ref) {
    const Element = asChild ? Slot.Root : "div";
    return (
      <Element {...props} ref={ref} className={cn("fu-page", className)} />
    );
  },
);
