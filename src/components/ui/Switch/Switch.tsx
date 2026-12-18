"use client";
import { cn } from "../../../utils.js";
import * as React from "react";
import { Switch as S } from "radix-ui";
/** Turn a binary setting on or off. */
export const Switch = React.forwardRef<HTMLButtonElement, S.SwitchProps>(
  function Switch({ className, ...props }, ref) {
    return (
      <S.Root {...props} ref={ref} className={cn("fu-switch", className)}>
        <S.Thumb />
      </S.Root>
    );
  },
);
export type SwitchProps = React.ComponentPropsWithoutRef<typeof Switch>;
