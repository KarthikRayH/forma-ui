"use client";
import { cn } from "../../../utils.js";
import * as React from "react";

/** Animate entry while honoring reduced motion. */
export const Transition = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { show: boolean }
>(function Transition({ show, className, ...props }, ref) {
  return show ? (
    <div {...props} ref={ref} className={cn("fu-transition", className)} />
  ) : null;
});
export type TransitionProps = React.ComponentPropsWithoutRef<typeof Transition>;
