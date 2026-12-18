"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Dialog, type DialogProps } from "../Dialog/index.js";
/** Present supporting content from the logical start or end edge. */
export const Drawer = React.forwardRef<
  HTMLDivElement,
  DialogProps & { side?: "start" | "end" }
>(function Drawer({ className, side = "end", ...props }, ref) {
  return (
    <Dialog
      {...props}
      ref={ref}
      className={cn("fu-drawer", "fu-" + side, className)}
    />
  );
});
export type DrawerProps = React.ComponentPropsWithoutRef<typeof Drawer>;
