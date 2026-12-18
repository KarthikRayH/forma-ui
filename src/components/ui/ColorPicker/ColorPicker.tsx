"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Input } from "../Input/index.js";

export type ColorPickerProps = React.ComponentPropsWithoutRef<"input"> & {
  error?: boolean;
};
/** Collect color input with native form and keyboard support. */
export const ColorPicker = React.forwardRef<HTMLInputElement, ColorPickerProps>(
  function ColorPicker({ error, className, ...props }, ref) {
    return (
      <Input
        type="color"
        aria-invalid={error || undefined}
        {...props}
        ref={ref}
        className={cn("fu-color", className)}
      />
    );
  },
);
