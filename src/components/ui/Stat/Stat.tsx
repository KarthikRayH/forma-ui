"use client";
import * as React from "react";
import { Card, type CardProps } from "../Card/index.js";
/** Summarize one metric with optional supporting context. */
export const Stat = React.forwardRef<
  HTMLDivElement,
  CardProps & { label: string; value: React.ReactNode }
>(function Stat({ label, value, children, ...props }, ref) {
  return (
    <Card ref={ref} {...props}>
      <div className="fu-helper">{label}</div>
      <strong className="fu-heading">{value}</strong>
      {children}
    </Card>
  );
});
export type StatProps = React.ComponentPropsWithoutRef<typeof Stat>;
