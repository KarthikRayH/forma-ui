"use client";
import { cn } from "../../../utils.js";
import * as React from "react";

/** Pair term labels with corresponding values. */
export const DescriptionList = React.forwardRef<
  HTMLDListElement,
  React.HTMLAttributes<HTMLDListElement> & {
    items: { term: string; description: React.ReactNode }[];
  }
>(function DescriptionList({ items, className, ...props }, ref) {
  return (
    <dl {...props} ref={ref} className={cn("fu-dl", className)}>
      {items.map((i) => (
        <React.Fragment key={i.term}>
          <dt>{i.term}</dt>
          <dd>{i.description}</dd>
        </React.Fragment>
      ))}
    </dl>
  );
});
export type DescriptionListProps = React.ComponentPropsWithoutRef<
  typeof DescriptionList
>;
