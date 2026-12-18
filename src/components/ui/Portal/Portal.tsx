"use client";
import { usePortalTarget } from "../../../theme.js";
import * as React from "react";
import { Portal as P } from "radix-ui";
/** Render content into the nearest provider portal. */
export const Portal = React.forwardRef<HTMLDivElement, P.PortalProps>(
  function Portal(props, ref) {
    const target = usePortalTarget();
    return <P.Root container={target} {...props} ref={ref} />;
  },
);
export type PortalProps = React.ComponentPropsWithoutRef<typeof Portal>;
