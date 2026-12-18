"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
export type KbdProps = React.ComponentPropsWithoutRef<"kbd"> & {
  /** Compose onto a single child. */ asChild?: boolean;
};
/** Render kbd content with inherited theme tokens. */
export const Kbd = React.forwardRef<HTMLElement, KbdProps>(function Kbd(
  { asChild, className, ...props },
  ref,
) {
  const Element = asChild ? Slot.Root : "kbd";
  return <Element {...props} ref={ref} className={cn("fu-kbd", className)} />;
});
