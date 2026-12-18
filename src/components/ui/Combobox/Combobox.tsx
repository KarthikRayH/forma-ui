"use client";
import * as React from "react";
import { Input, type InputProps } from "../Input/index.js";
/** Suggest matching entries and allow free text. */
export const Combobox = React.forwardRef<
  HTMLInputElement,
  InputProps & { options: string[] }
>(function Combobox({ options, ...props }, ref) {
  const id = React.useId();
  return (
    <>
      <Input {...props} list={id} ref={ref} />
      <datalist id={id}>
        {options.map((o) => (
          <option key={o} value={o} />
        ))}
      </datalist>
    </>
  );
});
export type ComboboxProps = React.ComponentPropsWithoutRef<typeof Combobox>;
