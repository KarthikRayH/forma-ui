"use client";
import { cn } from "../../../utils.js";
import { usePortalTarget } from "../../../theme.js";
import * as React from "react";
import { ContextMenu as M } from "radix-ui";
import type { MenuAction } from "../DropdownMenu/index.js";

export interface ContextMenuProps extends M.ContextMenuProps {
  trigger: React.ReactElement;
  items: MenuAction[];
  className?: string;
  contentProps?: M.ContextMenuContentProps;
}
/** Show actions on context click, long press or keyboard invocation. */
export const ContextMenu = React.forwardRef<HTMLDivElement, ContextMenuProps>(
  function ContextMenu(
    { trigger, items, className, contentProps, ...props },
    ref,
  ) {
    const target = usePortalTarget();
    return (
      <M.Root {...props}>
        <M.Trigger asChild>{trigger}</M.Trigger>
        <M.Portal container={target}>
          <M.Content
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
