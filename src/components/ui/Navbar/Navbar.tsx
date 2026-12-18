"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
export type NavbarProps = React.ComponentPropsWithoutRef<"nav"> & {
  /** Compose onto a single child. */ asChild?: boolean;
};
/** Render navbar content with inherited theme tokens. */
export const Navbar = React.forwardRef<HTMLElement, NavbarProps>(
  function Navbar({ asChild, className, ...props }, ref) {
    const Element = asChild ? Slot.Root : "nav";
    return <Element {...props} ref={ref} className={cn("fu-nav", className)} />;
  },
);
