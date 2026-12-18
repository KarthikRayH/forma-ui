"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Tabs as T } from "radix-ui";
/** Switch between related panels with arrow keys or pointer input. */
export const Tabs = React.forwardRef<
  HTMLDivElement,
  T.TabsProps & {
    label: string;
    items: {
      value: string;
      label: React.ReactNode;
      content: React.ReactNode;
      disabled?: boolean;
    }[];
  }
>(function Tabs({ label, items, className, defaultValue, ...props }, ref) {
  return (
    <T.Root
      defaultValue={defaultValue ?? items.find((i) => !i.disabled)?.value}
      {...props}
      ref={ref}
      className={cn("fu-tabs", className)}
    >
      <T.List aria-label={label}>
        {items.map((i) => (
          <T.Trigger
            key={i.value}
            value={i.value}
            disabled={i.disabled}
            className="fu-btn fu-ghost"
          >
            {i.label}
          </T.Trigger>
        ))}
      </T.List>
      {items.map((i) => (
        <T.Content key={i.value} value={i.value}>
          {i.content}
        </T.Content>
      ))}
    </T.Root>
  );
});
export type TabsProps = React.ComponentPropsWithoutRef<typeof Tabs>;
