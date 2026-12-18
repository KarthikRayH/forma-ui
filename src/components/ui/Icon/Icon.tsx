"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
export type IconProps = React.ComponentPropsWithoutRef<"span"> & {
  /** Compose onto a single child. */ asChild?: boolean;
};
/** Render icon content with inherited theme tokens. */
export const Icon = React.forwardRef<HTMLSpanElement, IconProps>(function Icon(
  { asChild, className, ...props },
  ref,
) {
  const Element = asChild ? Slot.Root : "span";
  return (
    <Element
      aria-hidden={props["aria-label"] ? undefined : true}
      role={props["aria-label"] ? "img" : undefined}
      {...props}
      ref={ref}
      className={cn("fu-icon", className)}
    />
  );
});
