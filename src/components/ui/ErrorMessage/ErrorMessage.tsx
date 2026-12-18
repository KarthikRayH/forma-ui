"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Slot } from "radix-ui";
export type ErrorMessageProps = React.ComponentPropsWithoutRef<"p"> & {
  /** Compose onto a single child. */ asChild?: boolean;
};
/** Render error message content with inherited theme tokens. */
export const ErrorMessage = React.forwardRef<
  HTMLParagraphElement,
  ErrorMessageProps
>(function ErrorMessage({ asChild, className, ...props }, ref) {
  const Element = asChild ? Slot.Root : "p";
  return (
    <Element
      role="alert"
      {...props}
      ref={ref}
      className={cn("fu-error", className)}
    />
  );
});
