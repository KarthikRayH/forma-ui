"use client";
import * as React from "react";
import { Select, type SelectProps } from "../Select/index.js";
/** Select multiple values in a native list box. */
export const MultiSelect = React.forwardRef<
  HTMLSelectElement,
  SelectProps & { onValueChange?: (values: string[]) => void }
>(function MultiSelect({ onChange, onValueChange, ...props }, ref) {
  return (
    <Select
      {...props}
      multiple
      ref={ref}
      onChange={(e) => {
        onChange?.(e);
        onValueChange?.(Array.from(e.target.selectedOptions, (o) => o.value));
      }}
    />
  );
});
export type MultiSelectProps = React.ComponentPropsWithoutRef<
  typeof MultiSelect
>;
