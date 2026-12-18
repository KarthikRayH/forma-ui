"use client";
import { cn } from "../../../utils.js";
import { usePortalTarget } from "../../../theme.js";
import * as React from "react";
import { Tooltip as P } from "radix-ui";
export interface TooltipProps extends P.TooltipProps {
  trigger: React.ReactElement;
  className?: string;
  contentProps?: P.TooltipContentProps;
}
/** Explain an existing control on focus or hover. */
export const Tooltip = React.forwardRef<HTMLDivElement, TooltipProps>(
  function Tooltip(
    { trigger, children, className, contentProps, ...props },
    ref,
  ) {
    const target = usePortalTarget();
    return (
      <P.Provider>
        <P.Root {...props}>
          <P.Trigger asChild>{trigger}</P.Trigger>
          <P.Portal container={target}>
            <P.Content
              sideOffset={6}
              collisionPadding={10}
              {...contentProps}
              ref={ref}
              className={cn("fu-popup fu-tip", className)}
            >
              {children}
            </P.Content>
          </P.Portal>
        </P.Root>
      </P.Provider>
    );
  },
);
