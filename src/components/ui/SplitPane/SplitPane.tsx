"use client";
import * as React from "react";
import {
  ResizablePanels,
  type ResizablePanelsProps,
} from "../ResizablePanels/index.js";
export type SplitPaneProps = Omit<
  ResizablePanelsProps,
  "panels" | "direction"
> & {
  start: React.ReactNode;
  end: React.ReactNode;
  direction?: "horizontal" | "vertical";
};
/** Divide content into two resizable regions. */
export const SplitPane: React.ForwardRefExoticComponent<
  React.PropsWithoutRef<SplitPaneProps> &
    React.RefAttributes<React.ElementRef<typeof ResizablePanels>>
> = React.forwardRef<React.ElementRef<typeof ResizablePanels>, SplitPaneProps>(
  function SplitPane({ start, end, direction = "horizontal", ...props }, ref) {
    return (
      <ResizablePanels
        {...props}
        ref={ref}
        direction={direction}
        panels={[start, end]}
      />
    );
  },
);
