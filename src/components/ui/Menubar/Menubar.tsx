"use client";
import { cn } from "../../../utils.js";
import { usePortalTarget } from "../../../theme.js";
import * as React from "react";
import { Menubar as M } from "radix-ui";
import type { MenuAction } from "../DropdownMenu/index.js";
/** Use arrow keys to traverse grouped application commands. */
export const Menubar = React.forwardRef<
  HTMLDivElement,
  M.MenubarProps & { menus: { label: string; items: MenuAction[] }[] }
>(function Menubar({ menus, className, ...props }, ref) {
  const target = usePortalTarget();
  return (
    <M.Root {...props} ref={ref} className={cn("fu-row fu-flex", className)}>
      {menus.map((m) => (
        <M.Menu key={m.label}>
          <M.Trigger className="fu-btn fu-ghost">{m.label}</M.Trigger>
          <M.Portal container={target}>
            <M.Content className="fu-popup fu-menu">
              {m.items.map((i) => (
                <M.Item
                  key={i.label}
                  disabled={i.disabled}
                  onSelect={i.onSelect}
                >
                  {i.icon}
                  {i.label}
                </M.Item>
              ))}
            </M.Content>
          </M.Portal>
        </M.Menu>
      ))}
    </M.Root>
  );
});
export type MenubarProps = React.ComponentPropsWithoutRef<typeof Menubar>;
