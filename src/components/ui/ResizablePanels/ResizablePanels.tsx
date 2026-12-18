"use client";
import * as React from "react";
import {
  PanelGroup,
  Panel,
  PanelResizeHandle,
  type PanelGroupProps,
  type ImperativePanelGroupHandle,
} from "react-resizable-panels";
/** Resize a set of panels with pointer or keyboard handles. */
export const ResizablePanels = React.forwardRef<
  ImperativePanelGroupHandle,
  PanelGroupProps & {
    panels: React.ReactNode[];
    sizes?: number[];
    minSize?: number;
  }
>(function ResizablePanels({ panels, sizes, minSize = 10, ...props }, ref) {
  return (
    <PanelGroup {...props} ref={ref}>
      {panels.map((panel, i) => (
        <React.Fragment key={i}>
          {i > 0 && (
            <PanelResizeHandle
              aria-label={"Resize panel " + i}
              className="fu-handle"
            />
          )}
          <Panel minSize={minSize} defaultSize={sizes?.[i]}>
            {panel}
          </Panel>
        </React.Fragment>
      ))}
    </PanelGroup>
  );
});
export type ResizablePanelsProps = React.ComponentPropsWithoutRef<
  typeof ResizablePanels
>;
