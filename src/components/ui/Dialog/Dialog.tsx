"use client";
import { cn } from "../../../utils.js";
import { usePortalTarget } from "../../../theme.js";
import * as React from "react";
import { Dialog as D } from "radix-ui";
import { Button } from "../Button/index.js";
import { X } from "lucide-react";
export interface DialogProps extends D.DialogProps {
  trigger?: React.ReactElement;
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
  contentProps?: D.DialogContentProps;
}
/** Open a labeled modal with focus management and Escape dismissal. */
export const Dialog = React.forwardRef<HTMLDivElement, DialogProps>(
  function Dialog(
    {
      trigger,
      title,
      description,
      className,
      contentProps,
      children,
      ...props
    },
    ref,
  ) {
    const target = usePortalTarget();
    const prior = React.useRef<HTMLElement | null>(null);
    return (
      <D.Root {...props}>
        {trigger && <D.Trigger asChild>{trigger}</D.Trigger>}
        <D.Portal container={target}>
          <D.Overlay className="fu-backdrop" />
          <D.Content
            {...(!description ? { "aria-describedby": undefined } : {})}
            {...contentProps}
            onOpenAutoFocus={(event) => {
              prior.current =
                document.activeElement instanceof HTMLElement
                  ? document.activeElement
                  : null;
              contentProps?.onOpenAutoFocus?.(event);
            }}
            onCloseAutoFocus={(event) => {
              contentProps?.onCloseAutoFocus?.(event);
              if (
                !trigger &&
                !event.defaultPrevented &&
                prior.current?.isConnected
              ) {
                event.preventDefault();
                prior.current.focus();
              }
            }}
            className={cn("fu-modal", className)}
            ref={ref}
          >
            <D.Title className="fu-heading">{title}</D.Title>
            {description && (
              <D.Description className="fu-helper">{description}</D.Description>
            )}
            {children}
            <D.Close asChild>
              <Button
                variant="ghost"
                intent="neutral"
                className="fu-close"
                aria-label="Close"
              >
                <X size={18} />
              </Button>
            </D.Close>
          </D.Content>
        </D.Portal>
      </D.Root>
    );
  },
);
