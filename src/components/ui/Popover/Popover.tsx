"use client";
import { cn } from "../../../utils.js";
import { usePortalTarget } from "../../../theme.js";
import * as React from "react";
import { Popover as P } from "radix-ui";
export interface PopoverProps extends P.PopoverProps {
  trigger: React.ReactElement;
  className?: string;
  contentProps?: P.PopoverContentProps;
}
/** Anchor additional content to a trigger. */
export const Popover = React.forwardRef<HTMLDivElement, PopoverProps>(
  function Popover(
    { trigger, children, className, contentProps, ...props },
    ref,
  ) {
    const target = usePortalTarget();
    return (
      <P.Root {...props}>
        <P.Trigger asChild>{trigger}</P.Trigger>
        <P.Portal container={target}>
          <P.Content
            sideOffset={6}
            collisionPadding={10}
            {...contentProps}
            ref={ref}
            className={cn("fu-popup", className)}
          >
            {children}
          </P.Content>
        </P.Portal>
      </P.Root>
    );
  },
);
