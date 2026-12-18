"use client";
import * as React from "react";
import { Badge, type BadgeProps } from "../Badge/index.js";
import { X } from "lucide-react";
/** Display a removable selection. */
export const Tag = React.forwardRef<
  HTMLSpanElement,
  BadgeProps & { onRemove?: () => void; removeLabel?: string }
>(function Tag({ onRemove, removeLabel, children, ...props }, ref) {
  return (
    <Badge {...props} ref={ref}>
      {children}
      {onRemove && (
        <button
          type="button"
          className="fu-remove"
          onClick={onRemove}
          aria-label={
            removeLabel ??
            (typeof children === "string" ? "Remove " + children : "Remove")
          }
        >
          <X size={14} />
        </button>
      )}
    </Badge>
  );
});
export type TagProps = React.ComponentPropsWithoutRef<typeof Tag>;
