"use client";
import { cn } from "../../../utils.js";
import * as React from "react";

/** Show an ordered sequence of events. */
export const Timeline = React.forwardRef<
  HTMLOListElement,
  React.OlHTMLAttributes<HTMLOListElement> & {
    events: { time: string; label: string }[];
  }
>(function Timeline({ events, className, ...props }, ref) {
  return (
    <ol {...props} className={cn("fu-timeline", className)} ref={ref}>
      {events.map((e, i) => (
        <li key={i}>
          <div className="fu-helper">{e.time}</div>
          {e.label}
        </li>
      ))}
    </ol>
  );
});
export type TimelineProps = React.ComponentPropsWithoutRef<typeof Timeline>;
