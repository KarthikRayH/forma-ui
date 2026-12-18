"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
export type BottomNavProps = React.ComponentPropsWithoutRef<"nav"> & {
  /** Compose onto a single child. */ asChild?: boolean;
};
/** Render bottom nav content with inherited theme tokens. */
export const BottomNav = React.forwardRef<HTMLElement, BottomNavProps>(
  function BottomNav({ asChild, className, ...props }, ref) {
    const Element = asChild ? Slot.Root : "nav";
    return (
      <Element
        {...props}
        ref={ref}
        className={cn("fu-nav fu-bottom", className)}
      />
    );
  },
);
