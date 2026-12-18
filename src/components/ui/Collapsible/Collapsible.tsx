"use client";
import * as React from "react";
import { Collapsible as C } from "radix-ui";
/** Reveal supplementary content on demand. */
export const Collapsible = React.forwardRef<
  HTMLDivElement,
  C.CollapsibleProps & { label: React.ReactNode }
>(function Collapsible({ children, label, ...props }, ref) {
  return (
    <C.Root {...props} ref={ref}>
      <C.Trigger className="fu-btn fu-outline">{label}</C.Trigger>
      <C.Content>{children}</C.Content>
    </C.Root>
  );
});
export type CollapsibleProps = React.ComponentPropsWithoutRef<
  typeof Collapsible
>;
