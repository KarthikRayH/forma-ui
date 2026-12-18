"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
export type CodeProps = React.ComponentPropsWithoutRef<"code"> & {
  /** Compose onto a single child. */ asChild?: boolean;
};
/** Render code content with inherited theme tokens. */
export const Code = React.forwardRef<HTMLElement, CodeProps>(function Code(
  { asChild, className, ...props },
  ref,
) {
  const Element = asChild ? Slot.Root : "code";
  return <Element {...props} ref={ref} className={cn("fu-code", className)} />;
});
