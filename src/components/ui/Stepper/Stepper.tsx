"use client";
import { cn } from "../../../utils.js";
import { useControllableState } from "../../../utils.js";
import * as React from "react";
import { Button } from "../Button/index.js";
/** Track and change a zero-based workflow step. */
export const Stepper = React.forwardRef<
  HTMLOListElement,
  React.OlHTMLAttributes<HTMLOListElement> & {
    steps: string[];
    step?: number;
    defaultStep?: number;
    onStepChange?: (step: number) => void;
  }
>(function Stepper(
  { steps, step, defaultStep = 0, onStepChange, className, ...props },
  ref,
) {
  const [s, set] = useControllableState(step, defaultStep, onStepChange);
  return (
    <ol {...props} ref={ref} className={cn("fu-steps", className)}>
      {steps.map((name, i) => (
        <li key={name}>
          <Button
            variant={s === i ? "soft" : "ghost"}
            aria-current={s === i ? "step" : undefined}
            onClick={() => set(i)}
          >
            {i + 1}. {name}
          </Button>
        </li>
      ))}
    </ol>
  );
});
export type StepperProps = React.ComponentPropsWithoutRef<typeof Stepper>;
