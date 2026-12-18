"use client";
import { useControllableState } from "../../../utils.js";
import * as React from "react";
import { Command } from "cmdk";
import { Dialog, type DialogProps } from "../Dialog/index.js";
import type { MenuAction } from "../DropdownMenu/index.js";
/** Find and execute an action by typing its name. */
export const CommandPalette = React.forwardRef<
  HTMLDivElement,
  Omit<DialogProps, "title"> & {
    items: MenuAction[];
    title?: string;
    placeholder?: string;
  }
>(function CommandPalette(
  {
    title = "Commands",
    items,
    placeholder = "Search actions",
    open,
    defaultOpen = false,
    onOpenChange,
    ...props
  },
  ref,
) {
  const [visible, set] = useControllableState(open, defaultOpen, onOpenChange);
  return (
    <Dialog
      title={title}
      ref={ref}
      {...props}
      open={visible}
      onOpenChange={set}
    >
      <Command label={title}>
        <Command.Input className="fu-input" placeholder={placeholder} />
        <Command.List className="fu-menu">
          <Command.Empty>No results</Command.Empty>
          {items.map((i) => (
            <Command.Item
              key={i.label}
              disabled={i.disabled}
              onSelect={() => {
                set(false);
                i.onSelect?.();
              }}
              value={i.label}
            >
              {i.icon}
              {i.label}
            </Command.Item>
          ))}
        </Command.List>
      </Command>
    </Dialog>
  );
});
export type CommandPaletteProps = React.ComponentPropsWithoutRef<
  typeof CommandPalette
>;
