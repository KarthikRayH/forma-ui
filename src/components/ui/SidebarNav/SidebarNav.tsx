"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
export type SidebarNavProps = React.ComponentPropsWithoutRef<"nav"> & {
  /** Compose onto a single child. */ asChild?: boolean;
};
/** Render sidebar nav content with inherited theme tokens. */
export const SidebarNav = React.forwardRef<HTMLElement, SidebarNavProps>(
  function SidebarNav({ asChild, className, ...props }, ref) {
    const Element = asChild ? Slot.Root : "nav";
    return (
      <Element {...props} ref={ref} className={cn("fu-stack", className)} />
    );
  },
);
