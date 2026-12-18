"use client";
import { useControllableState } from "../../../utils.js";
import * as React from "react";
import { Radio } from "../Radio/index.js";
import { Fieldset } from "../Fieldset/index.js";
export interface RadioGroupProps extends Omit<
  React.FieldsetHTMLAttributes<HTMLFieldSetElement>,
  "defaultValue" | "value"
> {
  label: string;
  options: { label: string; value: string; disabled?: boolean }[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (next: string) => void;
}
/** Select a single option from a labeled set. */
export const RadioGroup = React.forwardRef<
  HTMLFieldSetElement,
  RadioGroupProps
>(function RadioGroup(
  { value, defaultValue = "", onValueChange, options, label, name, ...props },
  ref,
) {
  const [v, set] = useControllableState(value, defaultValue, onValueChange);
  const id = React.useId();
  return (
    <Fieldset {...props} ref={ref}>
      <legend>{label}</legend>
      {options.map((o) => (
        <label className="fu-choice" key={o.value}>
          <Radio
            name={name ?? id}
            disabled={o.disabled}
            value={o.value}
            checked={v === o.value}
            onChange={() => set(o.value)}
          />
          {o.label}
        </label>
      ))}
    </Fieldset>
  );
});
