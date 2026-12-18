"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Input } from "../Input/index.js";

export type NumberInputProps = React.ComponentPropsWithoutRef<"input"> & {
  error?: boolean;
};
/** Collect number input with native form and keyboard support. */
export const NumberInput = React.forwardRef<HTMLInputElement, NumberInputProps>(
  function NumberInput({ error, className, ...props }, ref) {
    return (
      <Input
        type="number"
        aria-invalid={error || undefined}
        {...props}
        ref={ref}
        className={cn("fu-number", className)}
      />
    );
  },
);
