"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
export type ContainerProps = React.ComponentPropsWithoutRef<"div"> & {
  /** Compose onto a single child. */ asChild?: boolean;
};
/** Render container content with inherited theme tokens. */
export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  function Container({ asChild, className, ...props }, ref) {
    const Element = asChild ? Slot.Root : "div";
    return (
      <Element {...props} ref={ref} className={cn("fu-container", className)} />
    );
  },
);
