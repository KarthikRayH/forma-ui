"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
export type HelperTextProps = React.ComponentPropsWithoutRef<"p"> & {
  /** Compose onto a single child. */ asChild?: boolean;
};
/** Render helper text content with inherited theme tokens. */
export const HelperText = React.forwardRef<
  HTMLParagraphElement,
  HelperTextProps
>(function HelperText({ asChild, className, ...props }, ref) {
  const Element = asChild ? Slot.Root : "p";
  return (
    <Element {...props} ref={ref} className={cn("fu-helper", className)} />
  );
});
