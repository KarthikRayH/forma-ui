"use client";
import * as React from "react";
import { NavigationMenu as N } from "radix-ui";
/** Navigate between destinations using labeled links. */
export const NavigationMenu = React.forwardRef<
  HTMLElement,
  N.NavigationMenuProps & {
    items: { href: string; label: string; active?: boolean }[];
  }
>(function NavigationMenu({ items, ...props }, ref) {
  return (
    <N.Root {...props} ref={ref}>
      <N.List className="fu-steps">
        {items.map((i) => (
          <N.Item key={i.href}>
            <N.Link href={i.href} active={i.active} className="fu-btn fu-ghost">
              {i.label}
            </N.Link>
          </N.Item>
        ))}
      </N.List>
    </N.Root>
  );
});
export type NavigationMenuProps = React.ComponentPropsWithoutRef<
  typeof NavigationMenu
>;
