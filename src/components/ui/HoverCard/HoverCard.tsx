"use client";
import { cn } from "../../../utils.js";
import { usePortalTarget } from "../../../theme.js";
import * as React from "react";
import { HoverCard as P } from "radix-ui";
export interface HoverCardProps extends P.HoverCardProps {
  trigger: React.ReactElement;
  className?: string;
  contentProps?: P.HoverCardContentProps;
}
/** Anchor additional content to a trigger. */
export const HoverCard = React.forwardRef<HTMLDivElement, HoverCardProps>(
  function HoverCard(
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
