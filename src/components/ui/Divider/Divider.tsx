"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Separator } from "radix-ui";
/** Separate related sections horizontally or vertically. */
export const Divider = React.forwardRef<
  HTMLDivElement,
  Separator.SeparatorProps
>(function Divider({ className, ...props }, ref) {
  return (
    <Separator.Root
      {...props}
      ref={ref}
      className={cn("fu-divider", className)}
    />
  );
});
export type DividerProps = React.ComponentPropsWithoutRef<typeof Divider>;
