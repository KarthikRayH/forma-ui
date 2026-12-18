"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
export type SidebarProps = React.ComponentPropsWithoutRef<"aside"> & {
  /** Compose onto a single child. */ asChild?: boolean;
};
/** Render sidebar content with inherited theme tokens. */
export const Sidebar = React.forwardRef<HTMLElement, SidebarProps>(
  function Sidebar({ asChild, className, ...props }, ref) {
    const Element = asChild ? Slot.Root : "aside";
    return (
      <Element {...props} ref={ref} className={cn("fu-sidebar", className)} />
    );
  },
);
