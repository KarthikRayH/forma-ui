"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Toggle } from "radix-ui";
/** Toggle one pressed state. */
export const ToggleButton = React.forwardRef<
  HTMLButtonElement,
  Toggle.ToggleProps
>(function ToggleButton({ className, ...props }, ref) {
  return (
    <Toggle.Root
      {...props}
      ref={ref}
      className={cn("fu-btn fu-outline", className)}
    />
  );
});
export type ToggleButtonProps = React.ComponentPropsWithoutRef<
  typeof ToggleButton
>;
