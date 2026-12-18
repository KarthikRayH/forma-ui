"use client";
import { cn } from "../../../utils.js";
import * as React from "react";

/** Represent loading content while preserving its space. */
export const Skeleton = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(function Skeleton({ className, ...props }, ref) {
  return (
    <div
      aria-hidden
      {...props}
      className={cn("fu-skeleton", className)}
      ref={ref}
    />
  );
});
export type SkeletonProps = React.ComponentPropsWithoutRef<typeof Skeleton>;
