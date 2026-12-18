"use client";
import * as React from "react";
import {
  ResizablePanels,
  type ResizablePanelsProps,
} from "../ResizablePanels/index.js";
/** Divide content into two resizable regions. */
export const SplitPane = React.forwardRef<
  React.ElementRef<typeof ResizablePanels>,
  Omit<ResizablePanelsProps, "panels" | "direction"> & {
    start: React.ReactNode;
    end: React.ReactNode;
    direction?: "horizontal" | "vertical";
  }
>(function SplitPane({ start, end, direction = "horizontal", ...props }, ref) {
  return (
    <ResizablePanels
      {...props}
      ref={ref}
      direction={direction}
      panels={[start, end]}
    />
  );
});
export type SplitPaneProps = React.ComponentPropsWithoutRef<typeof SplitPane>;
