"use client";
import { cn } from "../../../utils.js";
import { usePortalTarget } from "../../../theme.js";
import * as React from "react";
import { DropdownMenu as M } from "radix-ui";

export interface MenuAction {
  label: string;
  onSelect?: () => void;
  disabled?: boolean;
  icon?: React.ReactNode;
}
export interface DropdownMenuProps extends M.DropdownMenuProps {
  trigger: React.ReactElement;
  items: MenuAction[];
  className?: string;
  contentProps?: M.DropdownMenuContentProps;
}
/** Offer related actions from one trigger. */
export const DropdownMenu = React.forwardRef<HTMLDivElement, DropdownMenuProps>(
  function DropdownMenu(
    { trigger, items, className, contentProps, ...props },
    ref,
  ) {
    const target = usePortalTarget();
    return (
      <M.Root {...props}>
        <M.Trigger asChild>{trigger}</M.Trigger>
        <M.Portal container={target}>
          <M.Content
            sideOffset={6}
            collisionPadding={8}
            {...contentProps}
            ref={ref}
            className={cn("fu-popup fu-menu", className)}
          >
            {items.map((i) => (
              <M.Item key={i.label} disabled={i.disabled} onSelect={i.onSelect}>
                {i.icon}
                {i.label}
              </M.Item>
            ))}
          </M.Content>
        </M.Portal>
      </M.Root>
    );
  },
);
