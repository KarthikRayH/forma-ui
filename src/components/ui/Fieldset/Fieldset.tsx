"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
export type FieldsetProps = React.ComponentPropsWithoutRef<"fieldset"> & {
  /** Compose onto a single child. */ asChild?: boolean;
};
/** Render fieldset content with inherited theme tokens. */
export const Fieldset = React.forwardRef<HTMLFieldSetElement, FieldsetProps>(
  function Fieldset({ asChild, className, ...props }, ref) {
    const Element = asChild ? Slot.Root : "fieldset";
    return (
      <Element {...props} ref={ref} className={cn("fu-fieldset", className)} />
    );
  },
);
