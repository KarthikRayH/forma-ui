"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
export type FooterProps = React.ComponentPropsWithoutRef<"footer"> & {
  /** Compose onto a single child. */ asChild?: boolean;
};
/** Render footer content with inherited theme tokens. */
export const Footer = React.forwardRef<HTMLElement, FooterProps>(
  function Footer({ asChild, className, ...props }, ref) {
    const Element = asChild ? Slot.Root : "footer";
    return (
      <Element {...props} ref={ref} className={cn("fu-footer", className)} />
    );
  },
);
