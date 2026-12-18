"use client";
import * as React from "react";
import { FocusScope } from "@radix-ui/react-focus-scope";
/** Keep focus inside a temporary interactive region. */
export const FocusTrap = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof FocusScope>
>(function FocusTrap(props, ref) {
  return <FocusScope loop trapped {...props} ref={ref} />;
});
export type FocusTrapProps = React.ComponentPropsWithoutRef<typeof FocusTrap>;
