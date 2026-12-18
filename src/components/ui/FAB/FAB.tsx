"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Button, type ButtonProps } from "../Button/index.js";
/** Float a primary action over content. */
export const FAB = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function FAB({ className, ...props }, ref) {
    return <Button {...props} className={cn("fu-fab", className)} ref={ref} />;
  },
);
export type FABProps = React.ComponentPropsWithoutRef<typeof FAB>;
