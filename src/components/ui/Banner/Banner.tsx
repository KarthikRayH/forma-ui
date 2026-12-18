"use client";
import * as React from "react";
import { Alert, type AlertProps } from "../Alert/index.js";
import { IconButton } from "../IconButton/index.js";
import { X } from "lucide-react";
/** Present a dismissible announcement. */
export const Banner = React.forwardRef<
  HTMLDivElement,
  AlertProps & { onDismiss?: () => void }
>(function Banner({ onDismiss, children, ...props }, ref) {
  return (
    <Alert {...props} ref={ref}>
      {children}
      {onDismiss && (
        <IconButton aria-label="Dismiss" onClick={onDismiss}>
          <X size={16} />
        </IconButton>
      )}
    </Alert>
  );
});
export type BannerProps = React.ComponentPropsWithoutRef<typeof Banner>;
