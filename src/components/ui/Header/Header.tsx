"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
export type HeaderProps = React.ComponentPropsWithoutRef<"header"> & {
  /** Compose onto a single child. */ asChild?: boolean;
};
/** Render header content with inherited theme tokens. */
export const Header = React.forwardRef<HTMLElement, HeaderProps>(
  function Header({ asChild, className, ...props }, ref) {
    const Element = asChild ? Slot.Root : "header";
    return (
      <Element {...props} ref={ref} className={cn("fu-header", className)} />
    );
  },
);
