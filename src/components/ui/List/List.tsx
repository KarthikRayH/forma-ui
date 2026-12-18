"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
export type ListProps = React.ComponentPropsWithoutRef<"ul"> & {
  /** Compose onto a single child. */ asChild?: boolean;
};
/** Render list content with inherited theme tokens. */
export const List = React.forwardRef<HTMLUListElement, ListProps>(function List(
  { asChild, className, ...props },
  ref,
) {
  const Element = asChild ? Slot.Root : "ul";
  return <Element {...props} ref={ref} className={cn("fu-list", className)} />;
});
