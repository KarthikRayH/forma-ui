"use client";
import * as React from "react";
import {
  PanelGroup,
  Panel,
  PanelResizeHandle,
  type PanelGroupProps,
  type ImperativePanelGroupHandle,
} from "react-resizable-panels";
export type ResizablePanelsProps = PanelGroupProps & {
  panels: React.ReactNode[];
  sizes?: number[];
  minSize?: number;
};
/** Resize a set of panels with pointer or keyboard handles. */
export const ResizablePanels: React.ForwardRefExoticComponent<
  React.PropsWithoutRef<ResizablePanelsProps> &
    React.RefAttributes<ImperativePanelGroupHandle>
> = React.forwardRef<ImperativePanelGroupHandle, ResizablePanelsProps>(
  function ResizablePanels({ panels, sizes, minSize = 10, ...props }, ref) {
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
            <Panel
              minSize={minSize}
              defaultSize={sizes?.[i] ?? 100 / panels.length}
            >
              {panel}
            </Panel>
          </React.Fragment>
        ))}
      </PanelGroup>
    );
  },
);
