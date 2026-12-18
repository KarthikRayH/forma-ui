"use client";
import { cn } from "../../../utils.js";
import { usePortalTarget } from "../../../theme.js";
import * as React from "react";
import { AlertDialog as D } from "radix-ui";
import { Button } from "../Button/index.js";

export interface AlertDialogProps extends D.AlertDialogProps {
  trigger?: React.ReactElement;
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
  contentProps?: D.AlertDialogContentProps;
  onConfirm?: () => void;
  confirmLabel?: string;
  cancelLabel?: string;
}
/** Confirm an action with initial focus on Cancel. */
export const AlertDialog = React.forwardRef<HTMLDivElement, AlertDialogProps>(
  function AlertDialog(
    {
      trigger,
      title,
      description,
      className,
      contentProps,
      children,
      onConfirm,
      confirmLabel = "Confirm",
      cancelLabel = "Cancel",
      ...props
    },
    ref,
  ) {
    const target = usePortalTarget();
    return (
      <D.Root {...props}>
        {trigger && <D.Trigger asChild>{trigger}</D.Trigger>}
        <D.Portal container={target}>
          <D.Overlay className="fu-backdrop" />
          <D.Content
            {...(!description ? { "aria-describedby": undefined } : {})}
            {...contentProps}
            className={cn("fu-modal", className)}
            ref={ref}
          >
            <D.Title className="fu-heading">{title}</D.Title>
            {description && (
              <D.Description className="fu-helper">{description}</D.Description>
            )}
            {children}
            <div className="fu-actions">
              <D.Cancel asChild>
                <Button variant="outline">{cancelLabel}</Button>
              </D.Cancel>
              <D.Action asChild>
                <Button onClick={onConfirm}>{confirmLabel}</Button>
              </D.Action>
            </div>
          </D.Content>
        </D.Portal>
      </D.Root>
    );
  },
);
