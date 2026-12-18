"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Label } from "../Label/index.js";
import { HelperText } from "../HelperText/index.js";
import { ErrorMessage } from "../ErrorMessage/index.js";
/** Connect a label, instructions and errors to one input. */
export const FormField = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    label: string;
    hint?: string;
    error?: string;
    children: React.ReactElement;
  }
>(function FormField(
  { label, hint, error, children, className, ...props },
  ref,
) {
  const auto = React.useId();
  const id = children.props.id ?? auto;
  return (
    <div ref={ref} className={cn("fu-field", className)} {...props}>
      <Label htmlFor={id}>{label}</Label>
      {React.cloneElement(children, {
        id,
        "aria-invalid": error ? true : children.props["aria-invalid"],
        "aria-describedby":
          cn(
            children.props["aria-describedby"],
            (hint || error) && id + "-note",
          ) || undefined,
      })}
      {error ? (
        <ErrorMessage id={id + "-note"}>{error}</ErrorMessage>
      ) : hint ? (
        <HelperText id={id + "-note"}>{hint}</HelperText>
      ) : null}
    </div>
  );
});
export type FormFieldProps = React.ComponentPropsWithoutRef<typeof FormField>;
