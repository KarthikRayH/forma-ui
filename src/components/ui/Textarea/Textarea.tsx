"use client";
import { cn } from "../../../utils.js";
import * as React from "react";

export type TextareaProps = React.ComponentPropsWithoutRef<"textarea"> & {
  error?: boolean;
};
/** Collect textarea input with native form and keyboard support. */
export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea({ error, className, ...props }, ref) {
    return (
      <textarea
        aria-invalid={error || undefined}
        {...props}
        ref={ref}
        className={cn("fu-input", className)}
      />
    );
  },
);
