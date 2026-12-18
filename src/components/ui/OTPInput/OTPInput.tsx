"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { unstable_OneTimePasswordField as O } from "radix-ui";
/** Enter a one-time code with paste support. */
export const OTPInput = React.forwardRef<
  HTMLDivElement,
  O.OneTimePasswordFieldProps & { length?: number }
>(function OTPInput({ length = 6, className, ...props }, ref) {
  return (
    <O.Root
      aria-label="One-time code"
      validationType="numeric"
      {...props}
      ref={ref}
      className={cn("fu-otp", className)}
    >
      {Array.from({ length }, (_, i) => (
        <O.Input
          className="fu-input"
          key={i}
          index={i}
          aria-label={"Digit " + (i + 1)}
        />
      ))}
      <O.HiddenInput />
    </O.Root>
  );
});
export type OTPInputProps = React.ComponentPropsWithoutRef<typeof OTPInput>;
