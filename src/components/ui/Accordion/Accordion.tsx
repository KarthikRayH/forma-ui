"use client";
import * as React from "react";
import { Accordion as A } from "radix-ui";
import { ChevronDown } from "lucide-react";
/** Organize sections that expand with keyboard or pointer input. */
export const Accordion = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof A.Root> & {
    items: {
      value: string;
      label: string;
      content: React.ReactNode;
      disabled?: boolean;
    }[];
  }
>(function Accordion({ items, ...props }, ref) {
  return (
    <A.Root {...props} ref={ref}>
      {items.map((i) => (
        <A.Item
          key={i.value}
          value={i.value}
          disabled={i.disabled}
          className="fu-section"
        >
          <A.Header>
            <A.Trigger className="fu-btn fu-ghost">
              {i.label}
              <ChevronDown size={16} />
            </A.Trigger>
          </A.Header>
          <A.Content>{i.content}</A.Content>
        </A.Item>
      ))}
    </A.Root>
  );
});
export type AccordionProps = React.ComponentPropsWithoutRef<typeof Accordion>;
