"use client";
import { cn } from "../../../utils.js";
import * as React from "react";

/** Display a measured value on a known scale. */
export const Meter = React.forwardRef<
  HTMLMeterElement,
  React.ComponentPropsWithoutRef<"meter">
>(function Meter({ className, ...props }, ref) {
  return <meter {...props} ref={ref} className={cn("fu-meter", className)} />;
});
export type MeterProps = React.ComponentPropsWithoutRef<typeof Meter>;
