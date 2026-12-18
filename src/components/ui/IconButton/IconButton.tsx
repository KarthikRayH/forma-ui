"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Button, type ButtonProps } from "../Button/index.js";
export interface IconButtonProps extends ButtonProps {
  "aria-label": string;
}
/** Use a short action name for an icon-only button. */
export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  function IconButton({ className, ...props }, ref) {
    return (
      <Button
        variant="ghost"
        intent="neutral"
        {...props}
        className={cn("fu-icon-btn", className)}
        ref={ref}
      />
    );
  },
);
