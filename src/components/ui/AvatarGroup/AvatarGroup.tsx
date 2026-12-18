"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
export type AvatarGroupProps = React.ComponentPropsWithoutRef<"div"> & {
  /** Compose onto a single child. */ asChild?: boolean;
};
/** Render avatar group content with inherited theme tokens. */
export const AvatarGroup = React.forwardRef<HTMLDivElement, AvatarGroupProps>(
  function AvatarGroup({ asChild, className, ...props }, ref) {
    const Element = asChild ? Slot.Root : "div";
    return (
      <Element {...props} ref={ref} className={cn("fu-avatars", className)} />
    );
  },
);
